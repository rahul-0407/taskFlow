import { describe, expect, it } from "bun:test";
import { parseNaturalLanguageTask } from "./parseNaturalLanguageTask";

describe("parseNaturalLanguageTask", () => {
  it("extracts concise first sentence as title and preserves full context in description", () => {
    const input =
      "Complete the DBMS assignment by Friday. High priority. Include normalization and indexing questions.";
    const result = parseNaturalLanguageTask(input);

    expect(result.title).toBe("Complete the DBMS assignment by Friday");
    expect(result.description).toBe(input);
  });

  it("handles short single-sentence input cleanly", () => {
    const result = parseNaturalLanguageTask("  Review pull request  ");
    expect(result.title).toBe("Review pull request");
    expect(result.description).toBe("");
  });

  it("preserves full input in description when input exceeds 200 characters without punctuation", () => {
    const longInput = "Implement ".repeat(30).trim();
    const result = parseNaturalLanguageTask(longInput);

    expect(result.title.length).toBeLessThanOrEqual(200);
    expect(result.description).toBe(longInput);
  });
});
