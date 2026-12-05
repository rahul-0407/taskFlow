import type { CookieOptions } from "express";
import { env } from "../config/env";

export function getAuthCookieOptions(): CookieOptions {
  const isProd = env.NODE_ENV === "production";
  const sameSite = env.COOKIE_SAME_SITE;
  return {
    httpOnly: true,
    secure: isProd || sameSite === "none",
    sameSite,
    path: "/",
    maxAge: env.COOKIE_MAX_AGE_MS,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

export function getClearAuthCookieOptions(): CookieOptions {
  const isProd = env.NODE_ENV === "production";
  const sameSite = env.COOKIE_SAME_SITE;
  return {
    httpOnly: true,
    secure: isProd || sameSite === "none",
    sameSite,
    path: "/",
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}
