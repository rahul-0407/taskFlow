import type { Request, Response } from "express";
import type { ApiError } from "@taskflow/shared";

export function notFoundHandler(_req: Request, res: Response<ApiError>) {
  res.status(404).json({
    message: "Route not found",
    code: "NOT_FOUND",
  });
}
