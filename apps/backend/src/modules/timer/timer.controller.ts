import type { Request, Response } from "express";
import {
  getActiveTimer,
  startTaskTimer,
  stopTaskTimer,
} from "./timer.service";

export async function startTimerController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const timer = await startTaskTimer(req.userId!, id);
  res.status(201).json({ data: timer });
}

export async function stopTimerController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const log = await stopTaskTimer(req.userId!, id);
  res.status(200).json({ data: log });
}

export async function getActiveTimerController(req: Request, res: Response) {
  const timer = await getActiveTimer(req.userId!);
  res.status(200).json({ data: timer });
}
