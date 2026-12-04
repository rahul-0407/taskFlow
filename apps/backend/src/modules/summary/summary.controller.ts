import type { Request, Response } from "express";
import type { DailySummaryQueryInput } from "@taskflow/shared";
import { getDailySummary } from "./summary.service";

export async function getDailySummaryController(req: Request, res: Response) {
  const query = res.locals.validatedQuery as DailySummaryQueryInput;
  const headerTz =
    typeof req.headers["x-timezone"] === "string"
      ? req.headers["x-timezone"]
      : undefined;

  const summary = await getDailySummary(req.userId!, query, headerTz);
  res.status(200).json({ data: summary });
}
