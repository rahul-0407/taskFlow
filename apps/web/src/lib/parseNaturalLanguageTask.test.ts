import { describe, expect, it } from "bun:test";
import { parseNaturalLanguageTask } from "./parseNaturalLanguageTask";

describe("parseNaturalLanguageTask", () => {
  it("extracts concise title and preserves full context for multi-sentence input", () => {
    const input =
      "Complete the DBMS assignment by Friday. High priority. Include normalization and indexing questions.";
    const result = parseNaturalLanguageTask(input);

    expect(result.title).toBe("Complete DBMS assignment");
    expect(result.description).toBe(input);
  });

  it("extracts concise title from 'regarding' clause and keeps full context in description", () => {
    const input =
      "Follow up with designer regarding the new dashboard wireframes tomorrow.";
    const result = parseNaturalLanguageTask(input);

    expect(result.title).toBe("Follow up with designer");
    expect(result.description).toBe(input);
  });

  it("extracts concise title from 'and' multi-clause sentence and keeps full context", () => {
    const input =
      "Prepare the project report and send it to the professor before Friday.";
    const result = parseNaturalLanguageTask(input);

    expect(result.title).toBe("Prepare project report");
    expect(result.description).toBe(input);
  });

  it("handles punctuation clauses like commas and semicolons", () => {
    const input = "Fix login redirect bug, verify cookie expiration in Safari";
    const result = parseNaturalLanguageTask(input);

    expect(result.title).toBe("Fix login redirect bug");
    expect(result.description).toBe(input);
  });

  it("handles short single-clause input without generating a redundant description", () => {
    const result = parseNaturalLanguageTask("  Review pull request  ");

    expect(result.title).toBe("Review pull request");
    expect(result.description).toBe("");
  });

  it("returns empty fields for empty or punctuation-only input", () => {
    expect(parseNaturalLanguageTask("   ")).toEqual({
      title: "",
      description: "",
    });
    expect(parseNaturalLanguageTask("...")).toEqual({
      title: "",
      description: "",
    });
  });

  it("preserves full input in description when input exceeds 200 characters without punctuation", () => {
    const longInput =
      "Refactor the authentication middleware and session cookie handling across all backend routes to support strict same-site origin verification and clean error serialization for automated integration test suites running in CI";
    const result = parseNaturalLanguageTask(longInput);

    expect(result.title.length).toBeLessThanOrEqual(72);
    expect(result.description).toBe(longInput);
  });
});
