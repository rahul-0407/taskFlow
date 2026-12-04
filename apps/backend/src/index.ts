import express, { type Express } from "express";
import { prisma } from "@taskflow/db";
import { healthResponseSchema } from "@taskflow/shared";

const app: Express = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get("/health", (_req, res) => {
  const payload = healthResponseSchema.parse({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
  res.json(payload);
});

export { app, prisma };

if (import.meta.main) {
  app.listen(port, () => {
    console.log(`Backend listening on http://localhost:${port}`);
  });
}
