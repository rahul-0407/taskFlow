import { randomBytes, scryptSync } from "node:crypto";
import { prisma, TaskStatus } from "../src/client";

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
}

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to run development seed script in production.");
  }

  const demoPassword = process.env.SEED_DEMO_PASSWORD;
  if (!demoPassword) {
    throw new Error(
      "Missing SEED_DEMO_PASSWORD environment variable. Set it in .env before running db:seed."
    );
  }

  const passwordHash = hashPassword(demoPassword);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@taskflow.local" },
    update: { name: "Demo User" },
    create: {
      name: "Demo User",
      email: "demo@taskflow.local",
      passwordHash,
    },
  });

  const existingTasksCount = await prisma.task.count({
    where: { userId: demoUser.id },
  });

  if (existingTasksCount === 0) {
    await prisma.task.createMany({
      data: [
        {
          userId: demoUser.id,
          title: "Set up TaskFlow workspace",
          description: "Initialize monorepo packages and database schema.",
          status: TaskStatus.COMPLETED,
          completedAt: new Date(),
        },
        {
          userId: demoUser.id,
          title: "Implement authentication endpoints",
          description: "Add registration and login routes in @taskflow/backend.",
          status: TaskStatus.IN_PROGRESS,
        },
        {
          userId: demoUser.id,
          title: "Build task timer UI",
          description: "Connect frontend timer controls to backend time logs.",
          status: TaskStatus.PENDING,
        },
      ],
    });
  }

  console.log(`Seeded demo user (${demoUser.email}) and sample tasks.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
