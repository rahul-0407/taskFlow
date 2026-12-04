import { prisma } from "@taskflow/db";
import { app } from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, () => {
  console.log(`TaskFlow backend listening on http://localhost:${env.PORT}`);
});

let isShuttingDown = false;

async function shutdown(signal: string) {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`Received ${signal}. Shutting down gracefully...`);

  server.close(async (closeError) => {
    if (closeError) {
      console.error("Error closing HTTP server:", closeError.message);
    }
    try {
      await prisma.$disconnect();
    } catch (dbError) {
      console.error(
        "Error disconnecting Prisma:",
        dbError instanceof Error ? dbError.message : "Unknown error"
      );
    }
    process.exit(closeError ? 1 : 0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
