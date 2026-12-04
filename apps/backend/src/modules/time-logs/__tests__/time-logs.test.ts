import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";

describe("Time Logs API", () => {
  const runId = randomUUID();
  const password = "SecurePassword123!";
  const user1 = request.agent(app);
  const user2 = request.agent(app);
  let user1Id = "";
  let user2Id = "";
  let task1Id = "";
  let task2Id = "";

  beforeAll(async () => {
    const u1 = await user1.post("/api/auth/signup").send({
      name: "Logs User 1",
      email: `logs-u1-${runId}@test.taskflow.local`,
      password,
    });
    user1Id = u1.body.data.user.id;

    const u2 = await user2.post("/api/auth/signup").send({
      name: "Logs User 2",
      email: `logs-u2-${runId}@test.taskflow.local`,
      password,
    });
    user2Id = u2.body.data.user.id;

    const t1 = await user1.post("/api/tasks").send({ title: "Log Task 1" });
    task1Id = t1.body.data.id;

    const t2 = await user1.post("/api/tasks").send({ title: "Log Task 2" });
    task2Id = t2.body.data.id;

    await prisma.timeLog.createMany({
      data: [
        // Entirely before Dec 2..4
        {
          userId: user1Id,
          taskId: task1Id,
          startTime: new Date("2026-12-01T10:00:00.000Z"),
          endTime: new Date("2026-12-01T10:30:00.000Z"),
          duration: 1800,
        },
        // Fully inside Dec 2..4
        {
          userId: user1Id,
          taskId: task2Id,
          startTime: new Date("2026-12-03T14:00:00.000Z"),
          endTime: new Date("2026-12-03T14:15:00.000Z"),
          duration: 900,
        },
        // Starts before Dec 10, ends inside Dec 10..12
        {
          userId: user1Id,
          taskId: task1Id,
          startTime: new Date("2026-12-09T23:00:00.000Z"),
          endTime: new Date("2026-12-10T01:00:00.000Z"),
          duration: 7200,
        },
        // Starts inside Dec 10..12, ends after Dec 10..12
        {
          userId: user1Id,
          taskId: task1Id,
          startTime: new Date("2026-12-12T23:00:00.000Z"),
          endTime: new Date("2026-12-13T01:00:00.000Z"),
          duration: 7200,
        },
        // Covers entire Dec 10..12 range
        {
          userId: user1Id,
          taskId: task2Id,
          startTime: new Date("2026-12-09T12:00:00.000Z"),
          endTime: new Date("2026-12-13T12:00:00.000Z"),
          duration: 345600,
        },
        // Active session starting inside Dec 10..12
        {
          userId: user1Id,
          taskId: task2Id,
          startTime: new Date("2026-12-11T09:00:00.000Z"),
          endTime: null,
          duration: null,
        },
      ],
    });
  });

  afterAll(async () => {
    const ids = [user1Id, user2Id].filter(Boolean);
    if (ids.length > 0) {
      await prisma.user.deleteMany({
        where: { id: { in: ids } },
      });
    }
    await prisma.$disconnect();
  });

  it("GET /api/time-logs lists logs scoped to user and filters by taskId and date range", async () => {
    const allRes = await user1.get("/api/time-logs");
    expect(allRes.status).toBe(200);
    expect(allRes.body.data.length).toBe(6);
    expect(allRes.body.meta.total).toBe(6);

    const byTask = await user1.get(`/api/time-logs?taskId=${task1Id}`);
    expect(byTask.status).toBe(200);
    expect(byTask.body.data.length).toBe(3);

    const byDate = await user1.get(
      "/api/time-logs?from=2026-12-02&to=2026-12-04"
    );
    expect(byDate.status).toBe(200);
    expect(byDate.body.data.length).toBe(1);
    expect(byDate.body.data[0].taskId).toBe(task2Id);
  });

  it("GET /api/time-logs returns overlapping, spanning, and active sessions for [from, to]", async () => {
    const res = await user1.get(
      "/api/time-logs?from=2026-12-10&to=2026-12-12"
    );
    expect(res.status).toBe(200);
    // Should include: Dec 9->10, Dec 12->13, Dec 9->13, and active Dec 11->null (4 logs)
    // Should exclude: Dec 1 and Dec 3
    expect(res.body.data.length).toBe(4);
    const hasActive = res.body.data.some(
      (log: { endTime: string | null }) => log.endTime === null
    );
    expect(hasActive).toBe(true);
  });

  it("GET /api/tasks/:id/time-logs returns logs for owner and 404 for another user", async () => {
    const ownerRes = await user1.get(`/api/tasks/${task1Id}/time-logs`);
    expect(ownerRes.status).toBe(200);
    expect(ownerRes.body.data.length).toBe(3);

    const otherRes = await user2.get(`/api/tasks/${task1Id}/time-logs`);
    expect(otherRes.status).toBe(404);
    expect(otherRes.body.code).toBe("NOT_FOUND");
  });
});
