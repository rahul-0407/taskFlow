import { describe, expect, it } from "bun:test";
import type { TimeLogDto } from "@taskflow/shared";
import { localDateFilterToUtcIso, summarizeTimeLogs } from "./timeLogsUtils";

describe("timeLogsUtils", () => {
  it("converts local YYYY-MM-DD filters to timezone-aware UTC ISO boundaries", () => {
    const startIso = localDateFilterToUtcIso("2026-12-01", false, "Asia/Kolkata");
    const endIso = localDateFilterToUtcIso("2026-12-01", true, "Asia/Kolkata");

    expect(startIso).toBe("2026-11-30T18:30:00.000Z");
    expect(endIso).toBe("2026-12-01T18:29:59.999Z");
  });

  it("summarizes daily totals and clips outside-range slices without double counting", () => {
    const nowMs = new Date("2026-12-02T01:00:00.000+05:30").getTime();
    const logs: TimeLogDto[] = [
      {
        id: "l1",
        userId: "u1",
        taskId: "t1",
        taskTitle: "Night Session",
        startTime: "2026-12-01T23:30:00.000+05:30",
        endTime: "2026-12-02T00:30:00.000+05:30",
        duration: 3600,
        createdAt: "2026-12-01T23:30:00.000+05:30",
      },
      {
        id: "l2",
        userId: "u1",
        taskId: "t1",
        taskTitle: "Active Session",
        startTime: "2026-12-02T00:45:00.000+05:30",
        endTime: null,
        duration: null,
        createdAt: "2026-12-02T00:45:00.000+05:30",
      },
    ];

    const summary = summarizeTimeLogs(
      logs,
      "Asia/Kolkata",
      "2026-12-02",
      "2026-12-02",
      nowMs
    );

    // 30m (1800s) from midnight-crossing log + 15m (900s) from active log = 2700s
    expect(summary.totalSeconds).toBe(2700);
    expect(summary.dailyTotals.length).toBe(1);
    expect(summary.dailyTotals[0]?.dateStr).toBe("2026-12-02");
    expect(summary.dailyTotals[0]?.sessionCount).toBe(2);
  });
});
