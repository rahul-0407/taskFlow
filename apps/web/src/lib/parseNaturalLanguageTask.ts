export interface ParsedNaturalLanguageTask {
  title: string;
  description: string;
}

const MAX_TITLE_LENGTH = 200;

/**
 * Deterministic client-side natural-language task parser.
 * Extracts a concise title from the first sentence/clause and preserves
 * the full context in description so no user input is ever discarded.
 */
export function parseNaturalLanguageTask(
  rawInput: string
): ParsedNaturalLanguageTask {
  const normalized = rawInput.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return { title: "", description: "" };
  }

  // Split on sentence boundary (. ! ?) or newline-like separators
  const sentenceMatch = /^(.+?)(?:[.!?](?:\s+|$))(.*)$/.exec(normalized);

  if (sentenceMatch) {
    const firstSentence = (sentenceMatch[1] ?? "").trim();
    const rest = (sentenceMatch[2] ?? "").trim();

    if (firstSentence.length > 0 && firstSentence.length <= MAX_TITLE_LENGTH) {
      return {
        title: firstSentence,
        // Preserve full context if there is trailing detail; if rest exists, keep full input or rest
        description: rest ? normalized : "",
      };
    }
  }

  if (normalized.length <= MAX_TITLE_LENGTH) {
    return {
      title: normalized,
      description: "",
    };
  }

  // Ambiguous or very long single-clause input: truncate title cleanly at word boundary
  // and preserve the full original text in description.
  const slice = normalized.slice(0, MAX_TITLE_LENGTH);
  const lastSpace = slice.lastIndexOf(" ");
  const title =
    lastSpace > 40 ? slice.slice(0, lastSpace).trim() : slice.trim();

  return {
    title,
    description: normalized,
  };
}
