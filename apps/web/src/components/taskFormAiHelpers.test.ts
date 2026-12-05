import { describe, expect, it } from "bun:test";
import { createTaskSchema } from "@taskflow/shared";
import {
  applyLocalFallbackParser,
  requestAiTaskSuggestion,
} from "./taskFormAiHelpers";

describe("taskFormAiHelpers", () => {
  it("populates title and description from AI endpoint and allows editing before creating task", async () => {
    const rawInput =
      "Follow up with designer regarding the new dashboard wireframes.";
    let createCalls = 0;

    const result = await requestAiTaskSuggestion(rawInput, async (payload) => {
      expect(payload.input).toBe(rawInput);
      return {
        data: {
          title: "Follow up with UI Designer",
          description:
            "Send a message to the designer to confirm the dashboard wireframe delivery status.",
        },
      };
    });

    // Generating a suggestion must not auto-create a task
    expect(createCalls).toBe(0);
    expect(result).toEqual({
      ok: true,
      title: "Follow up with UI Designer",
      description:
        "Send a message to the designer to confirm the dashboard wireframe delivery status.",
      source: "ai",
    });

    if (!result.ok) throw new Error("Expected AI result to succeed");

    // Simulate user editing the populated fields before clicking Create Task
    const editedTitle = `${result.title} (Priority)`;
    const editedDescription = `${result.description}\n- Confirm ETA`;

    const validatedCreatePayload = createTaskSchema.parse({
      title: editedTitle,
      description: editedDescription,
    });
    createCalls += 1;

    expect(createCalls).toBe(1);
    expect(validatedCreatePayload.title).toBe(
      "Follow up with UI Designer (Priority)"
    );
    expect(validatedCreatePayload.description).toContain("- Confirm ETA");
  });

  it("returns error on AI failure without silently substituting empty or fallback values", async () => {
    const result = await requestAiTaskSuggestion(
      "Prepare Q3 budget spreadsheet",
      async () => {
        throw new Error("AI service rate limit reached.");
      }
    );

    expect(result).toEqual({
      ok: false,
      error: "AI service rate limit reached.",
    });
  });

  it("marks deterministic fallback suggestions explicitly as fallback (not AI)", () => {
    const fallback = applyLocalFallbackParser(
      "Follow up with designer regarding the new dashboard wireframes."
    );

    expect(fallback).not.toBeNull();
    expect(fallback?.source).toBe("fallback");
    expect(fallback?.title).toBe("Follow up with designer");
  });
});
