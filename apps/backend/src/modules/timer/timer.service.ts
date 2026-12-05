import { randomUUID } from "node:crypto";
import { Prisma, prisma, type TaskStatus } from "@taskflow/db";
import type { ActiveTimerDto, TimeLogDto } from "@taskflow/shared";
import { AppError } from "../../middleware/errorHandler";

function isUniqueConstraintError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") return true;
    if (error.code === "P2010") {
      const metaCode = (error.meta as { code?: unknown } | undefined)?.code;
      if (metaCode === "23505") return true;
    }
  }
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    if (code === "P2002" || code === "23505") return true;
  }
  if (
    error instanceof Error &&
    (error.message.includes("TimeLog_one_active_timer_per_user_idx") ||
      error.message.includes("Code: `23505`"))
  ) {
    return true;
  }
  return false;
}

function isTransactionStartError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === "P2028";
  }
  if (typeof error === "object" && error !== null && "code" in error) {
    return (error as { code?: unknown }).code === "P2028";
  }
  if (error instanceof Error) {
    return error.message.includes("Unable to start a transaction in the given time");
  }
  return false;
}

export async function startTaskTimer(
  userId: string,
  taskId: string
): Promise<ActiveTimerDto> {
  // Perform read-only ownership, status, and pre-check outside the transaction
  // to minimize transaction hold time against pooled Neon connections.
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
    select: { id: true, title: true, status: true },
  });

  if (!task) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  if (task.status === "COMPLETED") {
    throw new AppError(
      "Cannot start timer for a completed task",
      400,
      "TASK_COMPLETED"
    );
  }

  const existingActive = await prisma.timeLog.findFirst({
    where: { userId, endTime: null },
    select: { id: true },
  });

  if (existingActive) {
    throw new AppError(
      "An active timer is already running",
      409,
      "ACTIVE_TIMER_EXISTS"
    );
  }

  try {
    return await prisma.$transaction(
      async (tx) => {
        const logId = randomUUID();
        const inserted = await tx.$queryRaw<
          Array<{ id: string; startTime: Date }>
        >`
          INSERT INTO "TimeLog" ("id", "userId", "taskId", "startTime", "endTime", "duration", "createdAt")
          VALUES (${logId}::uuid, ${userId}::uuid, ${taskId}::uuid, NOW(), NULL, NULL, NOW())
          RETURNING "id", "startTime"
        `;

        const createdLog = inserted[0];
        if (!createdLog) {
          throw new AppError(
            "Failed to start timer",
            500,
            "INTERNAL_SERVER_ERROR"
          );
        }

        let nextStatus: TaskStatus = task.status;
        if (task.status === "PENDING") {
          const updatedTask = await tx.task.update({
            where: { id: taskId },
            data: { status: "IN_PROGRESS" },
            select: { status: true },
          });
          nextStatus = updatedTask.status;
        }

        return {
          id: createdLog.id,
          taskId: task.id,
          taskTitle: task.title,
          taskStatus: nextStatus,
          startTime: createdLog.startTime.toISOString(),
          isActive: true,
        };
      },
      {
        maxWait: 5000,
        timeout: 10000,
      }
    );
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      throw new AppError(
        "An active timer is already running",
        409,
        "ACTIVE_TIMER_EXISTS"
      );
    }
    if (isTransactionStartError(error)) {
      console.error("Timer start transaction acquisition failed:", {
        userId,
        taskId,
        message: error instanceof Error ? error.message : String(error),
      });
      throw new AppError(
        "Unable to start timer right now. Please try again.",
        503,
        "TIMER_TRANSACTION_TIMEOUT"
      );
    }
    throw error;
  }
}

export async function stopTaskTimer(
  userId: string,
  taskId: string
): Promise<TimeLogDto> {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
    select: { id: true, title: true },
  });

  if (!task) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  const stopped = await prisma.$queryRaw<
    Array<{
      id: string;
      userId: string;
      taskId: string;
      startTime: Date;
      endTime: Date;
      duration: number;
      createdAt: Date;
    }>
  >`
    UPDATE "TimeLog"
    SET
      "endTime" = NOW(),
      "duration" = GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (NOW() - "startTime"))))::int
    WHERE "userId" = ${userId}::uuid
      AND "taskId" = ${taskId}::uuid
      AND "endTime" IS NULL
    RETURNING "id", "userId", "taskId", "startTime", "endTime", "duration", "createdAt"
  `;

  const row = stopped[0];
  if (!row) {
    throw new AppError(
      "No active timer found for this task",
      409,
      "NO_ACTIVE_TIMER"
    );
  }

  return {
    id: row.id,
    userId: row.userId,
    taskId: row.taskId,
    taskTitle: task.title,
    startTime: row.startTime.toISOString(),
    endTime: row.endTime.toISOString(),
    duration: row.duration,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function getActiveTimer(
  userId: string
): Promise<ActiveTimerDto | null> {
  const active = await prisma.timeLog.findFirst({
    where: { userId, endTime: null },
    select: {
      id: true,
      taskId: true,
      startTime: true,
      task: {
        select: {
          title: true,
          status: true,
        },
      },
    },
  });

  if (!active) {
    return null;
  }

  return {
    id: active.id,
    taskId: active.taskId,
    taskTitle: active.task.title,
    taskStatus: active.task.status,
    startTime: active.startTime.toISOString(),
    isActive: true,
  };
}
