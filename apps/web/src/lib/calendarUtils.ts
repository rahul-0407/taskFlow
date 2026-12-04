import type { TimeLogDto } from "@taskflow/shared";
import { getLocalDateYYYYMMDD } from "./formatDuration";

export interface CalendarCellInfo {
  dateStr: string;
  dayNumber: number;
  isCurrentMonth: boolean;
}

export interface DaySessionSlice {
  logId: string;
  taskId: string;
  taskTitle: string;
  originalStartTime: string;
  originalEndTime: string | null;
  sliceStartMs: number;
  sliceEndMs: number;
  durationSeconds: number;
  isActive: boolean;
  crossesMidnightFromPrev: boolean;
  crossesMidnightToNext: boolean;
}

function getDatePartsInTz(date: Date, timeZone: string) {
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
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number.parseInt(parts.find((p) => p.type === type)?.value ?? "0", 10);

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

export function zonedMidnightToUtcMs(
  year: number,
  month: number,
  day: number,
  timeZone: string
): number {
  const targetUtcMs = Date.UTC(year, month - 1, day, 0, 0, 0, 0);
  let guessMs = targetUtcMs;

  for (let i = 0; i < 2; i++) {
    const p = getDatePartsInTz(new Date(guessMs), timeZone);
    const represented = Date.UTC(
      p.year,
      p.month - 1,
      p.day,
      p.hour,
      p.minute,
      p.second,
      0
    );
    guessMs -= represented - targetUtcMs;
  }

  return guessMs;
}

/**
 * Returns the 6-week (42-cell) Monday-first grid for a given year and 1-based month.
 */
export function buildMonthGrid(year: number, month: number): CalendarCellInfo[] {
  const firstOfMonth = new Date(Date.UTC(year, month - 1, 1));
  const jsDay = firstOfMonth.getUTCDay(); // 0=Sun..6=Sat
  const mondayOffset = (jsDay + 6) % 7; // Mon=0..Sun=6

  const startDate = new Date(Date.UTC(year, month - 1, 1 - mondayOffset));
  const cells: CalendarCellInfo[] = [];

  for (let i = 0; i < 42; i++) {
    const d = new Date(startDate.getTime() + i * 86_400_000);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const dateStr = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push({
      dateStr,
      dayNumber: day,
      isCurrentMonth: y === year && m === month,
    });
  }

  return cells;
}

export function stepYearMonth(
  year: number,
  month: number,
  deltaMonths: number
): { year: number; month: number } {
  const d = new Date(Date.UTC(year, month - 1 + deltaMonths, 1));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
  };
}

export function formatMonthYearLabel(year: number, month: number): string {
  const d = new Date(Date.UTC(year, month - 1, 15));
  return d.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Computes UTC ISO range for fetching all TimeLogs overlapping a visible month grid
 * (includes a 1-day buffer before the first cell to catch midnight-crossing sessions).
 */
export function getMonthQueryRangeIso(
  cells: CalendarCellInfo[],
  timeZone: string
): { fromIso: string; toIso: string } {
  const firstCell = cells[0]!;
  const lastCell = cells[cells.length - 1]!;

  const [fy, fm, fd] = firstCell.dateStr.split("-").map(Number) as [
    number,
    number,
    number,
  ];
  const [ly, lm, ld] = lastCell.dateStr.split("-").map(Number) as [
    number,
    number,
    number,
  ];

  // 1-day buffer before first visible cell so sessions starting late the previous day are included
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

/**
 * Splits TimeLogs across local calendar days in the user's timezone without double-counting.
 */
export function groupLogsByLocalDay(
  logs: TimeLogDto[],
  timeZone: string,
  nowMs: number = Date.now()
): Map<string, DaySessionSlice[]> {
  const byDay = new Map<string, DaySessionSlice[]>();

  for (const log of logs) {
    const startMs = Date.parse(log.startTime);
    if (Number.isNaN(startMs)) continue;

    const isActive = log.endTime === null;
    const rawEndMs = isActive ? nowMs : Date.parse(log.endTime!);
    const endMs = Number.isNaN(rawEndMs) ? startMs : Math.max(startMs, rawEndMs);

    const startDateStr = getLocalDateYYYYMMDD(new Date(startMs), timeZone);
    const endDateStr = getLocalDateYYYYMMDD(new Date(endMs), timeZone);

    let [cy, cm, cd] = startDateStr.split("-").map(Number) as [
      number,
      number,
      number,
    ];

    // Safety guard against malformed multi-year spans
    for (let step = 0; step < 366; step++) {
      const curDateStr = `${cy}-${String(cm).padStart(2, "0")}-${String(cd).padStart(2, "0")}`;
      const dayStartMs = zonedMidnightToUtcMs(cy, cm, cd, timeZone);
      const nextUtc = new Date(Date.UTC(cy, cm - 1, cd + 1));
      const dayEndMs = zonedMidnightToUtcMs(
        nextUtc.getUTCFullYear(),
        nextUtc.getUTCMonth() + 1,
        nextUtc.getUTCDate(),
        timeZone
      );

      const sliceStartMs = Math.max(startMs, dayStartMs);
      const sliceEndMs = Math.min(endMs, dayEndMs);
      const durationSeconds = Math.max(
        0,
        Math.floor((sliceEndMs - sliceStartMs) / 1000)
      );

      if (sliceEndMs > sliceStartMs || (isActive && curDateStr === endDateStr)) {
        const list = byDay.get(curDateStr) ?? [];
        list.push({
          logId: log.id,
          taskId: log.taskId,
          taskTitle: log.taskTitle ?? "Untitled Task",
          originalStartTime: log.startTime,
          originalEndTime: log.endTime,
          sliceStartMs,
          sliceEndMs,
          durationSeconds,
          isActive: isActive && curDateStr === endDateStr,
          crossesMidnightFromPrev: startDateStr !== curDateStr,
          crossesMidnightToNext: endDateStr !== curDateStr,
        });
        byDay.set(curDateStr, list);
      }

      if (curDateStr >= endDateStr) {
        break;
      }

      cy = nextUtc.getUTCFullYear();
      cm = nextUtc.getUTCMonth() + 1;
      cd = nextUtc.getUTCDate();
    }
  }

  for (const [, list] of byDay) {
    list.sort((a, b) => a.sliceStartMs - b.sliceStartMs);
  }

  return byDay;
}
