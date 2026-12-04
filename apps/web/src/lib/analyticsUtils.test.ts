import { describe, expect, it } from "bun:test";
import type { TaskDto, TimeLogDto } from "@taskflow/shared";
import { computeAnalytics, getTrailingLocalDates } from "./analyticsUtils";

describe("analyticsUtils", () => {
  it("computes trailing 7 and 30 local dates accurately", () => {
    const now = new Date("2026-12-05T10:00:00.000Z");
    const last7 = getTrailingLocalDates(7, "UTC", now);
    expect(last7.length).toBe(7);
    expect(last7[0]).toBe("2026-11-29");
    expect(last7[6]).toBe("2026-12-05");

    const last30 = getTrailingLocalDates(30, "UTC", now);
    expect(last30.length).toBe(30);
    expect(last30[0]).toBe("2026-11-06");
    expect(last30[29]).toBe("2026-12-05");
  });

  it("splits midnight-crossing logs, ranks tasks, and computes active-day average without double counting", () => {
    const now = new Date("2026-12-05T12:00:00.000+05:30");
    const logs: TimeLogDto[] = [
      // Crosses midnight in Asia/Kolkata: Dec 1 23:30 IST -> Dec 2 00:30 IST (1800s + 1800s)
      {
        id: "l1",
        userId: "u1",
        taskId: "t1",
        taskTitle: "Auth Module",
        startTime: "2026-12-01T18:00:00.000Z",
        endTime: "2026-12-01T19:00:00.000Z",
        duration: 3600,
        createdAt: "2026-12-01T18:00:00.000Z",
      },
      // Dec 3: 600s on Task 2
      {
        id: "l2",
        userId: "u1",
        taskId: "t2",
        taskTitle: "Write Docs",
        startTime: "2026-12-03T04:30:00.000Z",
        endTime: "2026-12-03T04:40:00.000Z",
        duration: 600,
        createdAt: "2026-12-03T04:30:00.000Z",
      },
      // Active timer started 5 minutes ago on Dec 5
      {
        id: "l3",
        userId: "u1",
        taskId: "t1",
        taskTitle: "Auth Module",
        startTime: new Date(now.getTime() - 300_000).toISOString(),
        endTime: null,
        duration: null,
        createdAt: new Date(now.getTime() - 300_000).toISOString(),
      },
    ];

    const tasks: TaskDto[] = [
      {
        id: "t1",
        userId: "u1",
        title: "Auth Module",
        description: null,
        status: "IN_PROGRESS",
        createdAt: "2026-11-01T00:00:00.000Z",
        updatedAt: "2026-12-05T00:00:00.000Z",
        completedAt: null,
        totalSeconds: 3900,
      },
      {
        id: "t2",
        userId: "u1",
        title: "Write Docs",
        description: null,
        status: "COMPLETED",
        createdAt: "2026-11-01T00:00:00.000Z",
        updatedAt: "2026-12-03T00:00:00.000Z",
        completedAt: "2026-12-03T05:00:00.000Z",
        totalSeconds: 600,
      },
      {
        id: "t3",
        userId: "u1",
        title: "Old Completed Task",
        description: null,
        status: "COMPLETED",
        createdAt: "2026-11-01T00:00:00.000Z",
        updatedAt: "2026-11-10T00:00:00.000Z",
        completedAt: "2026-11-10T00:00:00.000Z",
        totalSeconds: 0,
      },
    ];

    const result = computeAnalytics(logs, tasks, 7, "Asia/Kolkata", now);

    // 3600 + 600 + 300 = 4500s across 4 active days (Dec 1, Dec 2, Dec 3, Dec 5)
    expect(result.totalTrackedSeconds).toBe(4500);
    expect(result.activeDaysCount).toBe(4);
    expect(result.avgSecondsPerActiveDay).toBe(1125);
    expect(result.tasksWorkedOnCount).toBe(2);
    // Only t2 has completedAt in last 7 days; t3 was completed Nov 10
    expect(result.completedInRangeCount).toBe(1);
    expect(result.taskBreakdown[0]?.taskId).toBe("t1");
    expect(result.taskBreakdown[0]?.trackedSeconds).toBe(3900);
    expect(result.taskBreakdown[1]?.taskId).toBe("t2");
    expect(result.taskBreakdown[1]?.trackedSeconds).toBe(600);
    expect(result.statusCounts).toEqual({
      pending: 0,
      inProgress: 1,
      completed: 2,
      total: 3,
      completionRate: 67,
    });
  });
});
