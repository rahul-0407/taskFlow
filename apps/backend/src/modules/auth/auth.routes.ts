import { Router } from "express";
import { authRateLimiter } from "../../middleware/rateLimit";
import { requireAuth } from "../../middleware/requireAuth";
import { validateBody } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  loginController,
  logoutController,
  meController,
  signupController,
} from "./auth.controller";
import { loginSchema, signupSchema } from "./auth.validation";

const authRouter: Router = Router();

authRouter.post(
  "/signup",
  authRateLimiter,
  validateBody(signupSchema),
  asyncHandler(signupController)
);

authRouter.post(
  "/login",
  authRateLimiter,
  validateBody(loginSchema),
  asyncHandler(loginController)
);

authRouter.post("/logout", asyncHandler(logoutController));

authRouter.get("/me", requireAuth, asyncHandler(meController));

export { authRouter };
