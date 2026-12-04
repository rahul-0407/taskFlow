import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";
import { AppError } from "./errorHandler";

export function validateBody<T extends ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const firstIssue = result.error.issues[0]?.message ?? "Validation failed";
      next(new AppError(firstIssue, 400, "VALIDATION_ERROR"));
      return;
    }
    res.locals.validatedBody = result.data;
    next();
  };
}

export function validateQuery<T extends ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const firstIssue = result.error.issues[0]?.message ?? "Validation failed";
      next(new AppError(firstIssue, 400, "VALIDATION_ERROR"));
      return;
    }
    res.locals.validatedQuery = result.data;
    next();
  };
}

export function validateParams<T extends ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      const firstIssue = result.error.issues[0]?.message ?? "Validation failed";
      next(new AppError(firstIssue, 400, "VALIDATION_ERROR"));
      return;
    }
    res.locals.validatedParams = result.data;
    next();
  };
}
