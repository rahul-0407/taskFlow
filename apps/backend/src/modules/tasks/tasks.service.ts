import { prisma, type Prisma, type TaskStatus } from "@taskflow/db";
import type {
  CreateTaskInput,
  PaginationMeta,
  TaskDto,
  TaskQueryInput,
  UpdateTaskInput,
} from "@taskflow/shared";
import { AppError } from "../../middleware/errorHandler";

export interface TaskRecord {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt: Date | null;
}

export function toTaskDto(
  task: TaskRecord,
  totalSeconds = 0,
  hasTimeLogs = totalSeconds > 0
): TaskDto {
  return {
    id: task.id,
    userId: task.userId,
    title: task.title,
    description: task.description,
    status: task.status,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
    completedAt: task.completedAt ? task.completedAt.toISOString() : null,
    totalSeconds,
    hasTimeLogs,
  };
}

export async function getTaskHasTimeLogsSet(
  userId: string,
  taskIds: string[]
): Promise<Set<string>> {
  if (taskIds.length === 0) {
    return new Set();
  }

  const rows = await prisma.timeLog.groupBy({
    by: ["taskId"],
    where: {
      userId,
      taskId: { in: taskIds },
    },
  });

  return new Set(rows.map((row) => row.taskId));
}

export async function getTaskTrackedSecondsMap(
  userId: string,
  taskIds: string[]
): Promise<Map<string, number>> {
  const totals = new Map<string, number>();
  if (taskIds.length === 0) {
    return totals;
  }

  const [completedAggs, activeTimer] = await Promise.all([
    prisma.timeLog.groupBy({
      by: ["taskId"],
      where: {
        userId,
        taskId: { in: taskIds },
        endTime: { not: null },
      },
      _sum: {
        duration: true,
      },
    }),
    prisma.timeLog.findFirst({
      where: {
        userId,
        taskId: { in: taskIds },
        endTime: null,
      },
      select: {
        taskId: true,
        startTime: true,
      },
    }),
  ]);

  for (const row of completedAggs) {
    totals.set(row.taskId, row._sum.duration ?? 0);
  }

  if (activeTimer) {
    const elapsed = Math.max(
      0,
      Math.floor((Date.now() - activeTimer.startTime.getTime()) / 1000)
    );
    totals.set(
      activeTimer.taskId,
      (totals.get(activeTimer.taskId) ?? 0) + elapsed
    );
  }

  return totals;
}

export async function createTask(
  userId: string,
  input: CreateTaskInput
): Promise<TaskDto> {
  const created = await prisma.task.create({
    data: {
      userId,
      title: input.title,
      description: input.description ?? null,
      status: "PENDING",
      completedAt: null,
    },
  });

  return toTaskDto(created, 0);
}

export async function listTasks(
  userId: string,
  query: TaskQueryInput
): Promise<{ data: TaskDto[]; meta: PaginationMeta }> {
  const where: Prisma.TaskWhereInput = {
    userId,
    ...(query.status ? { status: query.status } : {}),
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: "insensitive" } },
            { description: { contains: query.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const skip = (query.page - 1) * query.limit;

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip,
      take: query.limit,
    }),
    prisma.task.count({ where }),
  ]);

  const taskIds = tasks.map((t) => t.id);
  const [totalsMap, hasLogsSet] = await Promise.all([
    getTaskTrackedSecondsMap(userId, taskIds),
    getTaskHasTimeLogsSet(userId, taskIds),
  ]);

  return {
    data: tasks.map((task) =>
      toTaskDto(task, totalsMap.get(task.id) ?? 0, hasLogsSet.has(task.id))
    ),
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.max(1, Math.ceil(total / query.limit)),
    },
  };
}

export async function getTaskById(
  userId: string,
  taskId: string
): Promise<TaskDto> {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
  });

  if (!task) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  const [totalsMap, hasLogsSet] = await Promise.all([
    getTaskTrackedSecondsMap(userId, [task.id]),
    getTaskHasTimeLogsSet(userId, [task.id]),
  ]);
  return toTaskDto(task, totalsMap.get(task.id) ?? 0, hasLogsSet.has(task.id));
}

export async function updateTask(
  userId: string,
  taskId: string,
  input: UpdateTaskInput
): Promise<TaskDto> {
  const existing = await prisma.task.findFirst({
    where: { id: taskId, userId },
  });

  if (!existing) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  if (input.status !== undefined && input.status !== existing.status) {
    if (existing.status === "COMPLETED") {
      throw new AppError(
        "Completed tasks cannot be moved back to Pending or In Progress.",
        400,
        "TASK_COMPLETED"
      );
    }

    if (input.status === "PENDING") {
      const existingLog = await prisma.timeLog.findFirst({
        where: { userId, taskId },
        select: { id: true },
      });

      if (existingLog) {
        throw new AppError(
          "Tasks with tracked time cannot be moved back to Pending.",
          400,
          "INVALID_STATUS_TRANSITION"
        );
      }
    }
  }

  let completedAt = existing.completedAt;
  if (input.status === "COMPLETED" && existing.status !== "COMPLETED") {
    completedAt = new Date();
  }

  const shouldStopActiveTimer =
    input.status === "COMPLETED" && existing.status !== "COMPLETED";

  const updated = await prisma.$transaction(async (tx) => {
    if (shouldStopActiveTimer) {
      await tx.$executeRaw`
        UPDATE "TimeLog"
        SET
          "endTime" = NOW(),
          "duration" = GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (NOW() - "startTime"))))::int
        WHERE "userId" = ${userId}::uuid
          AND "taskId" = ${taskId}::uuid
          AND "endTime" IS NULL
      `;
    }

    return tx.task.update({
      where: { id: taskId },
      data: {
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(input.description !== undefined
          ? { description: input.description }
          : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
        completedAt,
      },
    });
  });

  const [totalsMap, hasLogsSet] = await Promise.all([
    getTaskTrackedSecondsMap(userId, [updated.id]),
    getTaskHasTimeLogsSet(userId, [updated.id]),
  ]);
  return toTaskDto(
    updated,
    totalsMap.get(updated.id) ?? 0,
    hasLogsSet.has(updated.id)
  );
}

export async function deleteTask(
  userId: string,
  taskId: string
): Promise<{ id: string }> {
  const existing = await prisma.task.findFirst({
    where: { id: taskId, userId },
    select: { id: true },
  });

  if (!existing) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  const activeTimer = await prisma.timeLog.findFirst({
    where: { taskId, userId, endTime: null },
    select: { id: true },
  });

  if (activeTimer) {
    throw new AppError(
      "Cannot delete a task with an active timer",
      409,
      "ACTIVE_TIMER_EXISTS"
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.timeLog.deleteMany({
      where: { taskId, userId },
    });
    await tx.task.delete({
      where: { id: taskId },
    });
  });

  return { id: taskId };
}
