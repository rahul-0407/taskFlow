import { z } from "zod";

export const healthResponseSchema = z.object({
  status: z.enum(["ok", "error"]),
  database: z.enum(["connected", "disconnected"]).optional(),
  timestamp: z.string(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

export * from "./ai.schema";
export * from "./auth.schema";
export * from "./task.schema";
export * from "./timer.schema";
