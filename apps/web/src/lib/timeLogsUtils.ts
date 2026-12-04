import type { TimeLogDto } from "@taskflow/shared";
import { groupLogsByLocalDay, zonedMidnightToUtcMs } from "./calendarUtils";

export interface DailyLogTotal {
  dateStr: string;
  totalSeconds: number;
  sessionCount: number;
}

/**
 * Converts local YYYY-MM-DD from/to date inputs into UTC ISO boundaries in the user's timezone.
 */
export function localDateFilterToUtcIso(
  dateStr: string,
  isEnd: boolean,
  timeZone: string
): string | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return undefined;

  const year = Number.parseInt(match[1]!, 10);
  const month = Number.parseInt(match[2]!, 10);
  const day = Number.parseInt(match[3]!, 10);

  if (!isEnd) {
    return new Date(
      zonedMidnightToUtcMs(year, month, day, timeZone)
    ).toISOString();
  }

  const nextDay = new Date(Date.UTC(year, month - 1, day + 1));
  const nextMidnightMs = zonedMidnightToUtcMs(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
    timeZone
  );
  return new Date(nextMidnightMs - 1).toISOString();
}

/**
 * Computes total tracked seconds and daily grouped totals for a list of TimeLogs
 * in the user's timezone without double counting active sessions.
 */
export function summarizeTimeLogs(
  logs: TimeLogDto[],
  timeZone: string,
  fromDate?: string,
  toDate?: string,
  nowMs: number = Date.now()
): { totalSeconds: number; dailyTotals: DailyLogTotal[] } {
  const byDay = groupLogsByLocalDay(logs, timeZone, nowMs);
  const dailyTotals: DailyLogTotal[] = [];
  let totalSeconds = 0;

  for (const [dateStr, slices] of byDay.entries()) {
    if (fromDate && dateStr < fromDate) continue;
    if (toDate && dateStr > toDate) continue;

    const dayTotal = slices.reduce((sum, s) => sum + s.durationSeconds, 0);
    totalSeconds += dayTotal;
    dailyTotals.push({
      dateStr,
      totalSeconds: dayTotal,
      sessionCount: slices.length,
    });
  }

  dailyTotals.sort((a, b) => b.dateStr.localeCompare(a.dateStr));
  return { totalSeconds, dailyTotals };
}
