import { prisma, type Prisma } from "@taskflow/db";
import type {
  PaginationMeta,
  TimeLogDto,
  TimeLogQueryInput,
} from "@taskflow/shared";
import { AppError } from "../../middleware/errorHandler";

function parseDateBoundary(value: string, isEnd: boolean): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const suffix = isEnd ? "T23:59:59.999Z" : "T00:00:00.000Z";
    const parsed = new Date(`${value}${suffix}`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new AppError("Invalid date range filter", 400, "VALIDATION_ERROR");
  }
  return parsed;
}

export async function listTimeLogs(
  userId: string,
  query: TimeLogQueryInput
): Promise<{ data: TimeLogDto[]; meta: PaginationMeta }> {
  const rangeStart = query.from ? parseDateBoundary(query.from, false) : null;
  const rangeEnd = query.to ? parseDateBoundary(query.to, true) : null;

  const andConditions: Prisma.TimeLogWhereInput[] = [];

  // Interval overlap: startTime <= rangeEnd AND (endTime > rangeStart OR endTime IS NULL)
  if (rangeEnd) {
    andConditions.push({ startTime: { lte: rangeEnd } });
  }
  if (rangeStart) {
    andConditions.push({
      OR: [{ endTime: null }, { endTime: { gt: rangeStart } }],
    });
  }

  const where: Prisma.TimeLogWhereInput = {
    userId,
    ...(query.taskId ? { taskId: query.taskId } : {}),
    ...(andConditions.length > 0 ? { AND: andConditions } : {}),
  };

  const skip = (query.page - 1) * query.limit;

  const [logs, total] = await Promise.all([
    prisma.timeLog.findMany({
      where,
      orderBy: { startTime: "desc" },
      skip,
      take: query.limit,
      include: {
        task: {
          select: { title: true },
        },
      },
    }),
    prisma.timeLog.count({ where }),
  ]);

  return {
    data: logs.map((log) => ({
      id: log.id,
      userId: log.userId,
      taskId: log.taskId,
      taskTitle: log.task.title,
      startTime: log.startTime.toISOString(),
      endTime: log.endTime ? log.endTime.toISOString() : null,
      duration: log.duration,
      createdAt: log.createdAt.toISOString(),
    })),
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.max(1, Math.ceil(total / query.limit)),
    },
  };
}

export async function listTaskTimeLogs(
  userId: string,
  taskId: string,
  query: TimeLogQueryInput
): Promise<{ data: TimeLogDto[]; meta: PaginationMeta }> {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
    select: { id: true },
  });

  if (!task) {
    throw new AppError("Task not found", 404, "NOT_FOUND");
  }

  return listTimeLogs(userId, { ...query, taskId });
}
