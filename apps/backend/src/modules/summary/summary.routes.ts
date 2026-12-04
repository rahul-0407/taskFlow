import { Router } from "express";
import { dailySummaryQuerySchema } from "@taskflow/shared";
import { requireAuth } from "../../middleware/requireAuth";
import { validateQuery } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import { getDailySummaryController } from "./summary.controller";

const summaryRouter: Router = Router();

summaryRouter.use(requireAuth);

summaryRouter.get(
  "/daily",
  validateQuery(dailySummaryQuerySchema),
  asyncHandler(getDailySummaryController)
);

export { summaryRouter };
