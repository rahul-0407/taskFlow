import { describe, expect, it } from "bun:test";
import type { TimeLogDto } from "@taskflow/shared";
import {
  buildMonthGrid,
  groupLogsByLocalDay,
  stepYearMonth,
} from "./calendarUtils";

describe("calendarUtils", () => {
  it("handles December to January and January to December year transitions", () => {
    expect(stepYearMonth(2025, 12, 1)).toEqual({ year: 2026, month: 1 });
    expect(stepYearMonth(2026, 1, -1)).toEqual({ year: 2025, month: 12 });
  });

  it("builds a 42-cell Monday-first month grid", () => {
    const grid = buildMonthGrid(2026, 12);
    expect(grid.length).toBe(42);
    expect(grid[0]?.dateStr).toBe("2026-11-30");
    expect(grid[1]?.dateStr).toBe("2026-12-01");
    expect(grid[1]?.isCurrentMonth).toBe(true);
  });

  it("splits midnight-crossing sessions accurately in Asia/Kolkata without double counting", () => {
    const log: TimeLogDto = {
      id: "log-1",
      userId: "user-1",
      taskId: "task-1",
      taskTitle: "Implement authentication",
      startTime: "2026-12-01T18:00:00.000Z", // 23:30 IST on Dec 1
      endTime: "2026-12-01T19:00:00.000Z", // 00:30 IST on Dec 2
      duration: 3600,
      createdAt: "2026-12-01T18:00:00.000Z",
    };

    const grouped = groupLogsByLocalDay([log], "Asia/Kolkata");
    const dec1 = grouped.get("2026-12-01") ?? [];
    const dec2 = grouped.get("2026-12-02") ?? [];

    expect(dec1.length).toBe(1);
    expect(dec1[0]?.durationSeconds).toBe(1800);
    expect(dec1[0]?.crossesMidnightToNext).toBe(true);

    expect(dec2.length).toBe(1);
    expect(dec2[0]?.durationSeconds).toBe(1800);
    expect(dec2[0]?.crossesMidnightFromPrev).toBe(true);
  });
});
