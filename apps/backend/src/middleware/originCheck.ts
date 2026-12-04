import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { AppError } from "./errorHandler";

const STATE_CHANGING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function originCheck(req: Request, _res: Response, next: NextFunction) {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    next();
    return;
  }

  const origin = req.headers.origin;
  if (origin) {
    if (origin !== env.CORS_ORIGIN) {
      next(new AppError("Invalid request origin", 403, "FORBIDDEN"));
      return;
    }
    next();
    return;
  }

  const referer = req.headers.referer;
  if (referer) {
    try {
      const refererOrigin = new URL(referer).origin;
      if (refererOrigin !== env.CORS_ORIGIN) {
        next(new AppError("Invalid request origin", 403, "FORBIDDEN"));
        return;
      }
    } catch {
      next(new AppError("Invalid request origin", 403, "FORBIDDEN"));
      return;
    }
  }

  next();
}
