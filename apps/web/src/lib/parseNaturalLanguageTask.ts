export interface ParsedNaturalLanguageTask {
  title: string;
  description: string;
}

const MAX_TITLE_LENGTH = 200;
const TARGET_CONCISE_TITLE_LENGTH = 72;

const DETAIL_PREPOSITION_PATTERN =
  /\s+(?:regarding|about|concerning|related to|covering|including|in order to|so that|because)\b/i;

const CONJUNCTION_SPLIT_PATTERN = /\s+(?:and|then)\s+(?=[a-z])/i;

const DEADLINE_SUFFIX_PATTERN =
  /\s+(?:by|before|until|due|tomorrow|today|tonight|next\s+(?:week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|this\s+(?:week|weekend|morning|afternoon|evening)|on\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b/i;

const PUNCTUATION_CLAUSE_PATTERN = /[,;:\u2014\u2013]\s+/;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function truncateAtWordBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > 20 ? slice.slice(0, lastSpace) : slice).trim();
}

function capitalizeFirst(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function extractConciseTitle(firstSentence: string): string {
  let candidate = firstSentence.replace(/[.,;:!?-]+$/, "").trim();

  // 1. Split on detail prepositions (e.g., "regarding...", "about...", "including...")
  const detailMatch = DETAIL_PREPOSITION_PATTERN.exec(candidate);
  if (detailMatch && detailMatch.index > 0) {
    const prefix = candidate.slice(0, detailMatch.index).trim();
    if (countWords(prefix) >= 2) {
      candidate = prefix;
    }
  }

  // 2. Split on punctuation clauses (e.g., commas, semicolons, em-dashes)
  const punctMatch = PUNCTUATION_CLAUSE_PATTERN.exec(candidate);
  if (punctMatch && punctMatch.index > 0) {
    const prefix = candidate.slice(0, punctMatch.index).trim();
    if (countWords(prefix) >= 2) {
      candidate = prefix;
    }
  }

  // 3. Split on action conjunctions (e.g., "... and send it to ...")
  const conjMatch = CONJUNCTION_SPLIT_PATTERN.exec(candidate);
  if (conjMatch && conjMatch.index > 0) {
    const prefix = candidate.slice(0, conjMatch.index).trim();
    if (countWords(prefix) >= 2) {
      candidate = prefix;
    }
  }

  // 4. Trim trailing deadline/schedule phrases from the title
  const deadlineMatch = DEADLINE_SUFFIX_PATTERN.exec(candidate);
  if (deadlineMatch && deadlineMatch.index > 0) {
    const prefix = candidate.slice(0, deadlineMatch.index).trim();
    if (countWords(prefix) >= 2) {
      candidate = prefix;
    }
  }

  // 5. Tighten redundant "the" directly after an opening action verb
  // e.g. "Prepare the project report" -> "Prepare project report"
  const tightened = /^([A-Za-z]+)\s+the\s+(.+)$/i.exec(candidate);
  if (tightened && tightened[1] && tightened[2] && countWords(tightened[2]) >= 2) {
    candidate = `${tightened[1]} ${tightened[2]}`;
  }

  candidate = candidate.replace(/[.,;:!?-]+$/, "").trim();

  if (candidate.length > TARGET_CONCISE_TITLE_LENGTH) {
    candidate = truncateAtWordBoundary(candidate, TARGET_CONCISE_TITLE_LENGTH);
  }
  if (candidate.length > MAX_TITLE_LENGTH) {
    candidate = truncateAtWordBoundary(candidate, MAX_TITLE_LENGTH);
  }

  return capitalizeFirst(candidate);
}

/**
 * Deterministic client-side natural-language task parser.
 * Extracts a concise, action-oriented title and preserves the full context
 * in description whenever the input contains additional clauses or details.
 */
export function parseNaturalLanguageTask(
  rawInput: string
): ParsedNaturalLanguageTask {
  const normalized = rawInput.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return { title: "", description: "" };
  }

  const sentenceMatch = /^(.+?)(?:[.!?](?:\s+|$))(.*)$/.exec(normalized);
  const firstSentence = sentenceMatch
    ? (sentenceMatch[1] ?? "").trim()
    : normalized;
  const trailingText = sentenceMatch ? (sentenceMatch[2] ?? "").trim() : "";

  const title = extractConciseTitle(firstSentence || normalized);
  if (!title) {
    return { title: "", description: "" };
  }

  const hasTrailingSentences = trailingText.length > 0;
  const normalizedFirst = firstSentence.replace(/[.,;:!?-]+$/, "").trim();
  const wasCondensed =
    title.toLowerCase() !== normalizedFirst.toLowerCase();

  const description =
    hasTrailingSentences || wasCondensed || normalized.length > MAX_TITLE_LENGTH
      ? normalized
      : "";

  return {
    title,
    description,
  };
}
