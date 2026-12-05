import type { ApiSuccess, SuggestTaskInput, SuggestTaskSuggestion } from "@taskflow/shared";
import { aiApi, ApiClientError } from "../lib/api";
import { parseNaturalLanguageTask } from "../lib/parseNaturalLanguageTask";

export type SuggestionSource = "ai" | "fallback" | null;

export type AiSuggestionResult =
  | {
      ok: true;
      title: string;
      description: string;
      source: "ai";
    }
  | {
      ok: false;
      error: string;
    };

export type SuggestTaskFn = (
  input: SuggestTaskInput
) => Promise<ApiSuccess<SuggestTaskSuggestion>>;

export async function requestAiTaskSuggestion(
  naturalInput: string,
  suggestFn: SuggestTaskFn = aiApi.suggestTask
): Promise<AiSuggestionResult> {
  const trimmed = naturalInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: "Please enter a natural-language task note first.",
    };
  }

  try {
    const res = await suggestFn({ input: trimmed });
    return {
      ok: true,
      title: res.data.title,
      description: res.data.description,
      source: "ai",
    };
  } catch (err) {
    if (err instanceof ApiClientError) {
      return { ok: false, error: err.message };
    }
    if (err instanceof Error && err.message) {
      return { ok: false, error: err.message };
    }
    return {
      ok: false,
      error: "Unable to generate task suggestion right now. Please try again.",
    };
  }
}

export function applyLocalFallbackParser(naturalInput: string): {
  title: string;
  description: string;
  source: "fallback";
} | null {
  const parsed = parseNaturalLanguageTask(naturalInput);
  if (!parsed.title) {
    return null;
  }
  return {
    title: parsed.title,
    description: parsed.description,
    source: "fallback",
  };
}
