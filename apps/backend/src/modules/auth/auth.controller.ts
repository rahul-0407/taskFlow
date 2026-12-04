import type { Request, Response } from "express";
import type { LoginInput, SignupInput } from "@taskflow/shared";
import { env } from "../../config/env";
import {
  getAuthCookieOptions,
  getClearAuthCookieOptions,
} from "../../utils/cookies";
import {
  getAuthenticatedUser,
  loginUser,
  signupUser,
} from "./auth.service";

export async function signupController(_req: Request, res: Response) {
  const input = res.locals.validatedBody as SignupInput;
  const { user, token } = await signupUser(input);

  res.cookie(env.COOKIE_NAME, token, getAuthCookieOptions());
  res.status(201).json({ data: { user } });
}

export async function loginController(_req: Request, res: Response) {
  const input = res.locals.validatedBody as LoginInput;
  const { user, token } = await loginUser(input);

  res.cookie(env.COOKIE_NAME, token, getAuthCookieOptions());
  res.status(200).json({ data: { user } });
}

/**
 * Clears the HTTP-only JWT cookie.
 * Limitation: because JWTs are stateless, clearing the cookie on the client
 * does not revoke a previously copied/stolen token before its expiration.
 */
export async function logoutController(_req: Request, res: Response) {
  res.clearCookie(env.COOKIE_NAME, getClearAuthCookieOptions());
  res.status(200).json({ data: { message: "Logged out successfully" } });
}

export async function meController(req: Request, res: Response) {
  const user = await getAuthenticatedUser(req.userId!);
  res.status(200).json({ data: { user } });
}
