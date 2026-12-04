import type { TaskDto, TimeLogDto } from "@taskflow/shared";
import {
  groupLogsByLocalDay,
  zonedMidnightToUtcMs,
} from "./calendarUtils";
import { getLocalDateYYYYMMDD } from "./formatDuration";

export type AnalyticsRange = "7d" | "30d";

export interface DailyChartPoint {
  dateStr: string;
  shortLabel: string;
  trackedSeconds: number;
  sessionCount: number;
}

export interface TaskTimeBreakdownItem {
  taskId: string;
  taskTitle: string;
  trackedSeconds: number;
  percentage: number;
  isOther?: boolean;
}

export interface AnalyticsSummaryResult {
  dates: string[];
  totalTrackedSeconds: number;
  activeDaysCount: number;
  avgSecondsPerActiveDay: number;
  tasksWorkedOnCount: number;
  completedInRangeCount: number;
  dailyPoints: DailyChartPoint[];
  taskBreakdown: TaskTimeBreakdownItem[];
  statusCounts: {
    pending: number;
    inProgress: number;
    completed: number;
    total: number;
    completionRate: number;
  };
}

/**
 * Returns an ordered list of YYYY-MM-DD local dates for the trailing N days ending today.
 */
export function getTrailingLocalDates(
  days: number,
  timeZone: string,
  now: Date = new Date()
): string[] {
  const todayStr = getLocalDateYYYYMMDD(now, timeZone);
  const [ty, tm, td] = todayStr.split("-").map(Number) as [
    number,
    number,
    number,
  ];

  const dates: string[] = [];
  for (let offset = days - 1; offset >= 0; offset--) {
    const d = new Date(Date.UTC(ty, tm - 1, td - offset));
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    dates.push(`${yyyy}-${mm}-${dd}`);
  }
  return dates;
}

/**
 * Computes UTC ISO query bounds for a list of local YYYY-MM-DD dates,
 * including a 1-day buffer before the first date to catch midnight-crossing logs.
 */
export function getRangeQueryBoundsIso(
  dates: string[],
  timeZone: string
): { fromIso: string; toIso: string } {
  const first = dates[0]!;
  const last = dates[dates.length - 1]!;

  const [fy, fm, fd] = first.split("-").map(Number) as [number, number, number];
  const [ly, lm, ld] = last.split("-").map(Number) as [number, number, number];

  const prevDay = new Date(Date.UTC(fy, fm - 1, fd - 1));
  const fromMs = zonedMidnightToUtcMs(
    prevDay.getUTCFullYear(),
    prevDay.getUTCMonth() + 1,
    prevDay.getUTCDate(),
    timeZone
  );

  const nextDay = new Date(Date.UTC(ly, lm - 1, ld + 1));
  const toMs = zonedMidnightToUtcMs(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
    timeZone
  );

  return {
    fromIso: new Date(fromMs).toISOString(),
    toIso: new Date(toMs - 1).toISOString(),
  };
}

function formatShortDateLabel(dateStr: string, isSevenDay: boolean): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  if (isSevenDay) {
    return d.toLocaleDateString(undefined, {
      weekday: "short",
      timeZone: "UTC",
    });
  }
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function computeAnalytics(
  logs: TimeLogDto[],
  tasks: TaskDto[],
  days: number,
  timeZone: string,
  now: Date = new Date()
): AnalyticsSummaryResult {
  const nowMs = now.getTime();
  const dates = getTrailingLocalDates(days, timeZone, now);
  const dateSet = new Set(dates);

  // Splits midnight-crossing sessions across local days without double counting
  const byDay = groupLogsByLocalDay(logs, timeZone, nowMs);

  let totalTrackedSeconds = 0;
  let activeDaysCount = 0;
  const taskTotals = new Map<string, { title: string; seconds: number }>();

  const dailyPoints: DailyChartPoint[] = dates.map((dateStr) => {
    const daySlices = byDay.get(dateStr) ?? [];
    let daySeconds = 0;

    for (const slice of daySlices) {
      daySeconds += slice.durationSeconds;
      const prev = taskTotals.get(slice.taskId);
      if (prev) {
        prev.seconds += slice.durationSeconds;
      } else {
        taskTotals.set(slice.taskId, {
          title: slice.taskTitle,
          seconds: slice.durationSeconds,
        });
      }
    }

    if (daySeconds > 0) {
      activeDaysCount += 1;
    }
    totalTrackedSeconds += daySeconds;

    return {
      dateStr,
      shortLabel: formatShortDateLabel(dateStr, days <= 7),
      trackedSeconds: daySeconds,
      sessionCount: daySlices.length,
    };
  });

  const avgSecondsPerActiveDay =
    activeDaysCount > 0 ? Math.round(totalTrackedSeconds / activeDaysCount) : 0;

  // Rank tasks by tracked time in range; group tail (>5) into "Other"
  const sortedTasks = Array.from(taskTotals.entries())
    .filter(([, val]) => val.seconds > 0)
    .sort((a, b) => b[1].seconds - a[1].seconds);

  const topTasks = sortedTasks.slice(0, 5);
  const remainingTasks = sortedTasks.slice(5);

  const taskBreakdown: TaskTimeBreakdownItem[] = topTasks.map(
    ([taskId, val]) => ({
      taskId,
      taskTitle: val.title,
      trackedSeconds: val.seconds,
      percentage:
        totalTrackedSeconds > 0
          ? Math.round((val.seconds / totalTrackedSeconds) * 100)
          : 0,
    })
  );

  if (remainingTasks.length > 0) {
    const otherSeconds = remainingTasks.reduce(
      (sum, [, val]) => sum + val.seconds,
      0
    );
    taskBreakdown.push({
      taskId: "__other__",
      taskTitle: `Other (${remainingTasks.length} tasks)`,
      trackedSeconds: otherSeconds,
      percentage:
        totalTrackedSeconds > 0
          ? Math.round((otherSeconds / totalTrackedSeconds) * 100)
          : 0,
      isOther: true,
    });
  }

  let pending = 0;
  let inProgress = 0;
  let completed = 0;
  let completedInRangeCount = 0;

  for (const task of tasks) {
    if (task.status === "PENDING") pending += 1;
    else if (task.status === "IN_PROGRESS") inProgress += 1;
    else if (task.status === "COMPLETED") {
      completed += 1;
      if (task.completedAt) {
        const completedDate = getLocalDateYYYYMMDD(
          new Date(task.completedAt),
          timeZone
        );
        if (dateSet.has(completedDate)) {
          completedInRangeCount += 1;
        }
      }
    }
  }

  const totalTasks = tasks.length;
  const completionRate =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  return {
    dates,
    totalTrackedSeconds,
    activeDaysCount,
    avgSecondsPerActiveDay,
    tasksWorkedOnCount: taskTotals.size,
    completedInRangeCount,
    dailyPoints,
    taskBreakdown,
    statusCounts: {
      pending,
      inProgress,
      completed,
      total: totalTasks,
      completionRate,
    },
  };
}
