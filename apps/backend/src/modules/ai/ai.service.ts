import {
  suggestTaskResponseSchema,
  type SuggestTaskSuggestion,
} from "@taskflow/shared";
import { env } from "../../config/env";
import { AppError } from "../../middleware/errorHandler";

export interface SuggestTaskOptions {
  apiKey?: string;
  model?: string;
  timeoutMs?: number;
  fetchFn?: typeof fetch;
}

const SYSTEM_INSTRUCTION = [
  "You convert a user's natural-language task note into a concise, actionable task title and a clear, structured description.",
  "Rules:",
  "- Preserve the exact intent of the user's input.",
  "- Do not invent facts, people, deadlines, tools, or actions that are not supported by the input.",
  "- Keep the title concise (under 80 characters when possible, maximum 200 characters) and action-oriented.",
  "- Write a helpful, structured description (e.g., clear objective or short bullet points when appropriate) grounded strictly in the user's input.",
  "- Return JSON matching the requested schema.",
].join("\n");

interface GeminiResponsePayload {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

export async function suggestTaskWithGemini(
  input: string,
  options: SuggestTaskOptions = {}
): Promise<SuggestTaskSuggestion> {
  const apiKey = (options.apiKey ?? env.GEMINI_API_KEY ?? "").trim();
  if (!apiKey) {
    throw new AppError(
      "AI task generation is not configured on the server. Set GEMINI_API_KEY or use the local fallback parser.",
      503,
      "AI_NOT_CONFIGURED"
    );
  }

  const model = options.model ?? env.GEMINI_MODEL;
  const timeoutMs = options.timeoutMs ?? env.GEMINI_TIMEOUT_MS;
  const fetchFn = options.fetchFn ?? fetch;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetchFn(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: input }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              description: { type: "STRING" },
            },
            required: ["title", "description"],
          },
        },
      }),
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new AppError(
        "AI suggestion request timed out. Please try again or use the local fallback parser.",
        504,
        "AI_TIMEOUT"
      );
    }
    throw new AppError(
      "Unable to reach the AI service. Please try again later.",
      502,
      "AI_PROVIDER_ERROR"
    );
  } finally {
    clearTimeout(timeoutHandle);
  }

  if (response.status === 429) {
    throw new AppError(
      "AI service rate limit reached. Please wait a moment and try again.",
      429,
      "AI_RATE_LIMITED"
    );
  }

  if (!response.ok) {
    throw new AppError(
      "AI service returned an error. Please try again later.",
      502,
      "AI_PROVIDER_ERROR"
    );
  }

  let payload: GeminiResponsePayload;
  try {
    payload = (await response.json()) as GeminiResponsePayload;
  } catch {
    throw new AppError(
      "AI returned an invalid response format. Please try again.",
      502,
      "AI_INVALID_RESPONSE"
    );
  }

  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText || typeof rawText !== "string") {
    throw new AppError(
      "AI returned an empty suggestion. Please try again.",
      502,
      "AI_INVALID_RESPONSE"
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    throw new AppError(
      "AI returned malformed structured output. Please try again.",
      502,
      "AI_INVALID_RESPONSE"
    );
  }

  const validated = suggestTaskResponseSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppError(
      "AI suggestion did not match the expected task structure.",
      502,
      "AI_INVALID_RESPONSE"
    );
  }

  return validated.data;
}
