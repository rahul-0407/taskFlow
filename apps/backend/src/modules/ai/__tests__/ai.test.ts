import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";
import { env } from "../../../config/env";
import { AppError } from "../../../middleware/errorHandler";
import { suggestTaskWithGemini } from "../ai.service";

describe("AI Task Suggestion Service & API", () => {
  const testRunId = randomUUID();
  const email = `ai-test-${testRunId}@test.taskflow.local`;
  const password = "SecurePassword123!";
  const createdUserIds: string[] = [];
  const originalGeminiKey = env.GEMINI_API_KEY;

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    (env as { GEMINI_API_KEY: string }).GEMINI_API_KEY = originalGeminiKey;
  });

  afterAll(async () => {
    if (createdUserIds.length > 0) {
      await prisma.user.deleteMany({
        where: { id: { in: createdUserIds } },
      });
    }
    await prisma.$disconnect();
  });

  async function signupAndGetCookie() {
    const res = await request(app).post("/api/auth/signup").send({
      name: "AI Tester",
      email,
      password,
    });
    expect(res.status).toBe(201);
    createdUserIds.push(res.body.data.user.id);
    const cookie = res.headers["set-cookie"]?.[0];
    expect(cookie).toBeDefined();
    return cookie as string;
  }

  describe("suggestTaskWithGemini", () => {
    it("generates and validates structured title and description from Gemini", async () => {
      const fetchMock = vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: JSON.stringify({
                        title: "Follow up with UI Designer",
                        description:
                          "Send a message to the designer to confirm the dashboard wireframe delivery status.",
                      }),
                    },
                  ],
                },
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      );

      const result = await suggestTaskWithGemini(
        "Follow up with designer regarding the new dashboard wireframes.",
        {
          apiKey: "test-gemini-key",
          model: "gemini-2.5-flash",
          fetchFn: fetchMock as unknown as typeof fetch,
        }
      );

      expect(result).toEqual({
        title: "Follow up with UI Designer",
        description:
          "Send a message to the designer to confirm the dashboard wireframe delivery status.",
      });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [calledUrl, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(calledUrl).toContain("gemini-2.5-flash:generateContent");
      expect(calledUrl).not.toContain("test-gemini-key");
      expect((init.headers as Record<string, string>)["x-goog-api-key"]).toBe(
        "test-gemini-key"
      );
    });

    it("throws 503 AI_NOT_CONFIGURED when GEMINI_API_KEY is missing", async () => {
      await expect(
        suggestTaskWithGemini("Write weekly summary", { apiKey: "" })
      ).rejects.toMatchObject({
        statusCode: 503,
        code: "AI_NOT_CONFIGURED",
      });
    });

    it("throws 502 AI_INVALID_RESPONSE when provider returns malformed JSON", async () => {
      const fetchMock = vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            candidates: [{ content: { parts: [{ text: "{not valid json" }] } }],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      );

      await expect(
        suggestTaskWithGemini("Draft release notes", {
          apiKey: "test-gemini-key",
          fetchFn: fetchMock as unknown as typeof fetch,
        })
      ).rejects.toMatchObject({
        statusCode: 502,
        code: "AI_INVALID_RESPONSE",
      });
    });

    it("throws 502 AI_INVALID_RESPONSE when provider JSON fails Zod validation", async () => {
      const fetchMock = vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: {
                  parts: [{ text: JSON.stringify({ title: "", description: "ok" }) }],
                },
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      );

      await expect(
        suggestTaskWithGemini("Draft release notes", {
          apiKey: "test-gemini-key",
          fetchFn: fetchMock as unknown as typeof fetch,
        })
      ).rejects.toMatchObject({
        statusCode: 502,
        code: "AI_INVALID_RESPONSE",
      });
    });

    it("throws 504 AI_TIMEOUT when provider request aborts due to timeout", async () => {
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      const fetchMock = vi.fn().mockRejectedValue(abortErr);

      await expect(
        suggestTaskWithGemini("Review PR #42", {
          apiKey: "test-gemini-key",
          timeoutMs: 1000,
          fetchFn: fetchMock as unknown as typeof fetch,
        })
      ).rejects.toBeInstanceOf(AppError);

      await expect(
        suggestTaskWithGemini("Review PR #42", {
          apiKey: "test-gemini-key",
          timeoutMs: 1000,
          fetchFn: fetchMock as unknown as typeof fetch,
        })
      ).rejects.toMatchObject({
        statusCode: 504,
        code: "AI_TIMEOUT",
      });
    });

    it("throws 429 AI_RATE_LIMITED when provider returns 429", async () => {
      const fetchMock = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { code: 429 } }), {
          status: 429,
          headers: { "Content-Type": "application/json" },
        })
      );

      await expect(
        suggestTaskWithGemini("Prepare sprint demo", {
          apiKey: "test-gemini-key",
          fetchFn: fetchMock as unknown as typeof fetch,
        })
      ).rejects.toMatchObject({
        statusCode: 429,
        code: "AI_RATE_LIMITED",
      });
    });
  });

  describe("POST /api/ai/suggest-task", () => {
    it("requires authentication (401)", async () => {
      const res = await request(app).post("/api/ai/suggest-task").send({
        input: "Prepare slides for Monday review",
      });
      expect(res.status).toBe(401);
    });

    it("rejects empty input with 400 VALIDATION_ERROR", async () => {
      const cookie = await signupAndGetCookie();
      const res = await request(app)
        .post("/api/ai/suggest-task")
        .set("Cookie", cookie)
        .send({ input: "   " });

      expect(res.status).toBe(400);
      expect(res.body.code).toBe("VALIDATION_ERROR");
    });

    it("returns 200 with structured suggestion for authenticated user", async () => {
      const cookie = await request(app).post("/api/auth/login").send({
        email,
        password,
      });
      const authCookie = cookie.headers["set-cookie"]?.[0] as string;

      (env as { GEMINI_API_KEY: string }).GEMINI_API_KEY = "mock-api-key";
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue(
          new Response(
            JSON.stringify({
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        text: JSON.stringify({
                          title: "Follow up with UI Designer",
                          description:
                            "Send a message to the designer to confirm the dashboard wireframe delivery status.",
                        }),
                      },
                    ],
                  },
                },
              ],
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        )
      );

      const res = await request(app)
        .post("/api/ai/suggest-task")
        .set("Cookie", authCookie)
        .send({
          input: "Follow up with designer regarding the new dashboard wireframes.",
        });

      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        data: {
          title: "Follow up with UI Designer",
          description:
            "Send a message to the designer to confirm the dashboard wireframe delivery status.",
        },
      });
    });
  });
});
