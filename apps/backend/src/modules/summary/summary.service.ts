import { prisma } from "@taskflow/db";
import type {
  DailySummaryDto,
  DailySummaryQueryInput,
  DailySummaryTaskBreakdownItem,
  TaskDto,
} from "@taskflow/shared";
import { AppError } from "../../middleware/errorHandler";
import { getTaskTrackedSecondsMap, toTaskDto } from "../tasks/tasks.service";

function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function getDatePartsInTimeZone(
  date: Date,
  timeZone: string
): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes): number => {
    const val = parts.find((p) => p.type === type)?.value ?? "0";
    return Number.parseInt(val, 10);
  };

  const hour = get("hour");
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: hour === 24 ? 0 : hour,
    minute: get("minute"),
    second: get("second"),
  };
}

function zonedMidnightToUtc(
  year: number,
  month: number,
  day: number,
  timeZone: string
): Date {
  const targetUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0, 0);

  let guess = new Date(targetUtcMs);
  for (let i = 0; i < 2; i++) {
    const p = getDatePartsInTimeZone(guess, timeZone);
    const representedUtcMs = Date.UTC(
      p.year,
      p.month - 1,
      p.day,
      p.hour,
      p.minute,
      p.second,
      0
    );
    const diffMs = representedUtcMs - targetUtcMs;
    guess = new Date(guess.getTime() - diffMs);
  }

  return guess;
}

export function getDayBoundariesInTimeZone(
  dateStr: string,
  timeZone: string
): { dayStartUtc: Date; dayEndUtc: Date } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) {
    throw new AppError(
      "Date must be in YYYY-MM-DD format",
      400,
      "VALIDATION_ERROR"
    );
  }

  const year = Number.parseInt(match[1]!, 10);
  const month = Number.parseInt(match[2]!, 10);
  const day = Number.parseInt(match[3]!, 10);

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new AppError("Invalid calendar date", 400, "VALIDATION_ERROR");
  }

  const dayStartUtc = zonedMidnightToUtc(year, month, day, timeZone);
  const nextDay = new Date(Date.UTC(year, month - 1, day + 1));
  const dayEndUtc = zonedMidnightToUtc(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
    timeZone
  );

  return { dayStartUtc, dayEndUtc };
}

function formatDateInTimeZone(date: Date, timeZone: string): string {
  const p = getDatePartsInTimeZone(date, timeZone);
  const mm = String(p.month).padStart(2, "0");
  const dd = String(p.day).padStart(2, "0");
  return `${p.year}-${mm}-${dd}`;
}

export async function getDailySummary(
  userId: string,
  query: DailySummaryQueryInput,
  headerTimeZone?: string
): Promise<DailySummaryDto> {
  const candidateTz = query.tz ?? headerTimeZone ?? "UTC";
  if (!isValidTimeZone(candidateTz)) {
    throw new AppError("Invalid IANA timezone", 400, "VALIDATION_ERROR");
  }

  const now = new Date();
  const dateStr = query.date ?? formatDateInTimeZone(now, candidateTz);
  const { dayStartUtc, dayEndUtc } = getDayBoundariesInTimeZone(
    dateStr,
    candidateTz
  );

  const [overlappingLogs, allTasks] = await Promise.all([
    prisma.timeLog.findMany({
      where: {
        userId,
        startTime: { lt: dayEndUtc },
        OR: [{ endTime: null }, { endTime: { gt: dayStartUtc } }],
      },
      include: {
        task: {
          select: {
            id: true,
            title: true,
            status: true,
            completedAt: true,
          },
        },
      },
    }),
    prisma.task.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  const totalsMap = await getTaskTrackedSecondsMap(
    userId,
    allTasks.map((t) => t.id)
  );

  const breakdownMap = new Map<string, DailySummaryTaskBreakdownItem>();
  let totalTrackedSeconds = 0;

  const activeCapMs = Math.min(now.getTime(), dayEndUtc.getTime());

  for (const log of overlappingLogs) {
    const startMs = Math.max(log.startTime.getTime(), dayStartUtc.getTime());
    const endMs = log.endTime
      ? Math.min(log.endTime.getTime(), dayEndUtc.getTime())
      : activeCapMs;

    const overlapSeconds = Math.max(0, Math.floor((endMs - startMs) / 1000));
    totalTrackedSeconds += overlapSeconds;

    const existing = breakdownMap.get(log.taskId);
    if (existing) {
      existing.trackedSeconds += overlapSeconds;
    } else {
      breakdownMap.set(log.taskId, {
        taskId: log.task.id,
        title: log.task.title,
        status: log.task.status,
        trackedSeconds: overlapSeconds,
        completedAt: log.task.completedAt
          ? log.task.completedAt.toISOString()
          : null,
      });
    }
  }

  const pending: TaskDto[] = [];
  const inProgress: TaskDto[] = [];
  const completed: TaskDto[] = [];
  let completedTodayCount = 0;

  for (const task of allTasks) {
    const dto = toTaskDto(task, totalsMap.get(task.id) ?? 0);
    if (task.status === "PENDING") {
      pending.push(dto);
    } else if (task.status === "IN_PROGRESS") {
      inProgress.push(dto);
    } else if (task.status === "COMPLETED") {
      completed.push(dto);
      if (
        task.completedAt &&
        task.completedAt >= dayStartUtc &&
        task.completedAt < dayEndUtc
      ) {
        completedTodayCount += 1;
      }
    }
  }

  const tasksWorkedOn = Array.from(breakdownMap.values()).sort(
    (a, b) => b.trackedSeconds - a.trackedSeconds
  );

  return {
    date: dateStr,
    timezone: candidateTz,
    totalTrackedSeconds,
    tasksWorkedOnCount: tasksWorkedOn.length,
    completedTodayCount,
    counts: {
      pending: pending.length,
      inProgress: inProgress.length,
      completed: completed.length,
    },
    tasksWorkedOn,
    tasksByStatus: {
      pending,
      inProgress,
      completed,
    },
  };
}
