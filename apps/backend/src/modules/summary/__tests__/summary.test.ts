import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";

describe("Daily Summary API", () => {
  const runId = randomUUID();
  const password = "SecurePassword123!";
  const userAgent = request.agent(app);
  let userId = "";
  let midnightTaskId = "";
  let activeTaskId = "";
  let completedTaskId = "";

  beforeAll(async () => {
    const u = await userAgent.post("/api/auth/signup").send({
      name: "Summary User",
      email: `summary-${runId}@test.taskflow.local`,
      password,
    });
    userId = u.body.data.user.id;

    const tPending = await userAgent.post("/api/tasks").send({
      title: "Pending Task",
    });
    expect(tPending.status).toBe(201);

    const tMidnight = await userAgent.post("/api/tasks").send({
      title: "Midnight Crossing Task",
    });
    midnightTaskId = tMidnight.body.data.id;
    await userAgent
      .patch(`/api/tasks/${midnightTaskId}`)
      .send({ status: "IN_PROGRESS" });

    const tActive = await userAgent.post("/api/tasks").send({
      title: "Active Today Task",
    });
    activeTaskId = tActive.body.data.id;
    await userAgent
      .patch(`/api/tasks/${activeTaskId}`)
      .send({ status: "IN_PROGRESS" });

    const tCompleted = await userAgent.post("/api/tasks").send({
      title: "Completed On Dec 1 IST",
    });
    completedTaskId = tCompleted.body.data.id;

    // Set status COMPLETED and completedAt explicitly inside 2026-12-01 Asia/Kolkata
    await prisma.task.update({
      where: { id: completedTaskId },
      data: {
        status: "COMPLETED",
        completedAt: new Date("2026-12-01T15:00:00.000+05:30"),
      },
    });

    // Crossing midnight in Asia/Kolkata: 2026-12-01 23:30 IST -> 2026-12-02 00:30 IST
    await prisma.timeLog.create({
      data: {
        userId,
        taskId: midnightTaskId,
        startTime: new Date("2026-12-01T23:30:00.000+05:30"),
        endTime: new Date("2026-12-02T00:30:00.000+05:30"),
        duration: 3600,
      },
    });

    // Active timer started 5 minutes ago
    await prisma.timeLog.create({
      data: {
        userId,
        taskId: activeTaskId,
        startTime: new Date(Date.now() - 5 * 60 * 1000),
        endTime: null,
        duration: null,
      },
    });
  });

  afterAll(async () => {
    if (userId) {
      await prisma.user.deleteMany({
        where: { id: userId },
      });
    }
    await prisma.$disconnect();
  });

  it("splits midnight-crossing logs accurately across days in the supplied timezone", async () => {
    const day1 = await userAgent.get(
      "/api/summary/daily?date=2026-12-01&tz=Asia/Kolkata"
    );
    expect(day1.status).toBe(200);
    expect(day1.body.data.totalTrackedSeconds).toBe(1800);
    expect(day1.body.data.tasksWorkedOnCount).toBe(1);
    expect(day1.body.data.tasksWorkedOn[0].taskId).toBe(midnightTaskId);
    expect(day1.body.data.tasksWorkedOn[0].trackedSeconds).toBe(1800);
    expect(day1.body.data.completedTodayCount).toBe(1);
    expect(day1.body.data.counts).toEqual({
      pending: 1,
      inProgress: 2,
      completed: 1,
    });

    const day2 = await userAgent.get(
      "/api/summary/daily?date=2026-12-02&tz=Asia/Kolkata"
    );
    expect(day2.status).toBe(200);
    expect(day2.body.data.totalTrackedSeconds).toBe(1800);
    expect(day2.body.data.tasksWorkedOnCount).toBe(1);
    expect(day2.body.data.completedTodayCount).toBe(0);
  });

  it("includes active timer elapsed time for today without double counting", async () => {
    const todayRes = await userAgent.get(
      "/api/summary/daily?tz=Asia/Kolkata"
    );
    expect(todayRes.status).toBe(200);
    expect(todayRes.body.data.totalTrackedSeconds).toBeGreaterThanOrEqual(290);
    expect(todayRes.body.data.totalTrackedSeconds).toBeLessThan(400);
    expect(todayRes.body.data.tasksWorkedOnCount).toBe(1);
    expect(todayRes.body.data.tasksWorkedOn[0].taskId).toBe(activeTaskId);
  });

  it("returns 400 for an invalid timezone", async () => {
    const res = await userAgent.get(
      "/api/summary/daily?date=2026-12-01&tz=Invalid/Zone"
    );
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });
});
