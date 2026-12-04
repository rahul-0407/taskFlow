import { Router } from "express";
import { taskIdParamSchema } from "@taskflow/shared";
import { requireAuth } from "../../middleware/requireAuth";
import { validateParams } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  getActiveTimerController,
  startTimerController,
  stopTimerController,
} from "./timer.controller";

const timerRouter: Router = Router();

timerRouter.use(requireAuth);

timerRouter.post(
  "/tasks/:id/timer/start",
  validateParams(taskIdParamSchema),
  asyncHandler(startTimerController)
);

timerRouter.post(
  "/tasks/:id/timer/stop",
  validateParams(taskIdParamSchema),
  asyncHandler(stopTimerController)
);

timerRouter.get("/timer/active", asyncHandler(getActiveTimerController));

export { timerRouter };
