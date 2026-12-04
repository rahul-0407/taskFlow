import type { Request, Response } from "express";
import type {
  CreateTaskInput,
  TaskQueryInput,
  UpdateTaskInput,
} from "@taskflow/shared";
import {
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  updateTask,
} from "./tasks.service";

export async function createTaskController(req: Request, res: Response) {
  const input = res.locals.validatedBody as CreateTaskInput;
  const task = await createTask(req.userId!, input);
  res.status(201).json({ data: task });
}

export async function listTasksController(req: Request, res: Response) {
  const query = res.locals.validatedQuery as TaskQueryInput;
  const result = await listTasks(req.userId!, query);
  res.status(200).json(result);
}

export async function getTaskByIdController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const task = await getTaskById(req.userId!, id);
  res.status(200).json({ data: task });
}

export async function updateTaskController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const input = res.locals.validatedBody as UpdateTaskInput;
  const task = await updateTask(req.userId!, id, input);
  res.status(200).json({ data: task });
}

export async function deleteTaskController(req: Request, res: Response) {
  const { id } = res.locals.validatedParams as { id: string };
  const result = await deleteTask(req.userId!, id);
  res.status(200).json({ data: result });
}
