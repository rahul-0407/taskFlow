import { prisma, type Prisma, type TaskStatus } from "@taskflow/db";
import type {
  CreateTaskInput,
  PaginationMeta,
  TaskDto,
  TaskQueryInput,
  UpdateTaskInput,
} from "@taskflow/shared";
import { AppError } from "../../middleware/errorHandler";

function toTaskDto(task: {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt: Date | null;
}): TaskDto {
  return {
    id: task.id,
    userId: task.userId,
    title: task.title,
    description: task.description,
    status: task.status,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
    completedAt: task.completedAt ? task.completedAt.toISOString() : null,
  };
}

export async function createTask(
  userId: string,
  input: CreateTaskInput
): Promise<TaskDto> {
  const status = input.status ?? "PENDING";
  const created = await prisma.task.create({
    data: {
      userId,
      title: input.title,
      description: input.description ?? null,
      status,
      completedAt: status === "COMPLETED" ? new Date() : null,
    },
  });

  return toTaskDto(created);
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

  return {
    data: tasks.map(toTaskDto),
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

  return toTaskDto(task);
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

  let completedAt = existing.completedAt;
  if (input.status !== undefined) {
    if (input.status === "COMPLETED" && existing.status !== "COMPLETED") {
      completedAt = new Date();
    } else if (
      input.status !== "COMPLETED" &&
      existing.status === "COMPLETED"
    ) {
      completedAt = null;
    }
  }

  const updated = await prisma.task.update({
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

  return toTaskDto(updated);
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
