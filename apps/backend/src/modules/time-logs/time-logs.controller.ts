import type { Request, Response } from "express";
import type { TimeLogQueryInput } from "@taskflow/shared";
import { listTaskTimeLogs, listTimeLogs } from "./time-logs.service";

export async function listTimeLogsController(req: Request, res: Response) {
  const query = res.locals.validatedQuery as TimeLogQueryInput;
  const result = await listTimeLogs(req.userId!, query);
  res.status(200).json(result);
}

export async function listTaskTimeLogsController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const query = res.locals.validatedQuery as TimeLogQueryInput;
  const result = await listTaskTimeLogs(req.userId!, id, query);
  res.status(200).json(result);
}
