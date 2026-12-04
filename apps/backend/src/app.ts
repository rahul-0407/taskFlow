import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { prisma } from "@taskflow/db";
import { healthResponseSchema } from "@taskflow/shared";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import { asyncHandler } from "./utils/asyncHandler";

const app: Express = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get(
  "/api/health",
  asyncHandler(async (_req, res) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      const payload = healthResponseSchema.parse({
        status: "ok",
        database: "connected",
        timestamp: new Date().toISOString(),
      });
      res.status(200).json(payload);
    } catch {
      const payload = healthResponseSchema.parse({
        status: "error",
        database: "disconnected",
        timestamp: new Date().toISOString(),
      });
      res.status(503).json(payload);
    }
  })
);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
