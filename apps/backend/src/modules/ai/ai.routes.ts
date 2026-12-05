import { Router } from "express";
import { aiRateLimiter } from "../../middleware/rateLimit";
import { requireAuth } from "../../middleware/requireAuth";
import { validateBody } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import { suggestTaskController } from "./ai.controller";
import { suggestTaskRequestSchema } from "./ai.validation";

const aiRouter: Router = Router();

aiRouter.use(requireAuth);

aiRouter.post(
  "/suggest-task",
  aiRateLimiter,
  validateBody(suggestTaskRequestSchema),
  asyncHandler(suggestTaskController)
);

export { aiRouter };
