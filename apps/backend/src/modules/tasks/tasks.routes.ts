import { Router } from "express";
import { requireAuth } from "../../middleware/requireAuth";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  createTaskController,
  deleteTaskController,
  getTaskByIdController,
  listTasksController,
  updateTaskController,
} from "./tasks.controller";
import {
  createTaskSchema,
  taskIdParamSchema,
  taskQuerySchema,
  updateTaskSchema,
} from "./tasks.validation";

const tasksRouter: Router = Router();

tasksRouter.use(requireAuth);

tasksRouter.get(
  "/",
  validateQuery(taskQuerySchema),
  asyncHandler(listTasksController)
);

tasksRouter.post(
  "/",
  validateBody(createTaskSchema),
  asyncHandler(createTaskController)
);

tasksRouter.get(
  "/:id",
  validateParams(taskIdParamSchema),
  asyncHandler(getTaskByIdController)
);

tasksRouter.patch(
  "/:id",
  validateParams(taskIdParamSchema),
  validateBody(updateTaskSchema),
  asyncHandler(updateTaskController)
);

tasksRouter.delete(
  "/:id",
  validateParams(taskIdParamSchema),
  asyncHandler(deleteTaskController)
);

export { tasksRouter };
