import { Router } from "express";
import { taskIdParamSchema, timeLogQuerySchema } from "@taskflow/shared";
import { requireAuth } from "../../middleware/requireAuth";
import { validateParams, validateQuery } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  listTaskTimeLogsController,
  listTimeLogsController,
} from "./time-logs.controller";

const timeLogsRouter: Router = Router();

timeLogsRouter.use(requireAuth);

timeLogsRouter.get(
  "/time-logs",
  validateQuery(timeLogQuerySchema),
  asyncHandler(listTimeLogsController)
);

timeLogsRouter.get(
  "/tasks/:id/time-logs",
  validateParams(taskIdParamSchema),
  validateQuery(timeLogQuerySchema),
  asyncHandler(listTaskTimeLogsController)
);

export { timeLogsRouter };
