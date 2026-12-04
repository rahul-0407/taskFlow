import { z } from "zod";

export const timeLogQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  taskId: z.string().uuid("Invalid task ID").optional(),
  from: z.string().trim().min(1).optional(),
  to: z.string().trim().min(1).optional(),
});

export const dailySummaryQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .optional(),
  tz: z.string().trim().min(1).max(100).optional(),
});

export type TimeLogQueryInput = z.infer<typeof timeLogQuerySchema>;
export type DailySummaryQueryInput = z.infer<typeof dailySummaryQuerySchema>;
