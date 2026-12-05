import { z } from "zod";

export const suggestTaskRequestSchema = z.object({
  input: z
    .string()
    .trim()
    .min(1, "Please enter a task note to generate from")
    .max(2000, "Input must be at most 2000 characters"),
});

export const suggestTaskResponseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Generated title cannot be empty")
    .max(200, "Generated title must be at most 200 characters"),
  description: z
    .string()
    .trim()
    .max(5000, "Generated description must be at most 5000 characters"),
});

export type SuggestTaskInput = z.infer<typeof suggestTaskRequestSchema>;
export type SuggestTaskSuggestion = z.infer<typeof suggestTaskResponseSchema>;
