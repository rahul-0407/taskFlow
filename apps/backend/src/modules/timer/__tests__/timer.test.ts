import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";

describe("Timer API", () => {
  const runId = randomUUID();
  const password = "SecurePassword123!";
  const user1 = request.agent(app);
  const user2 = request.agent(app);
  let user1Id = "";
  let user2Id = "";
  let task1Id = "";
  let task2Id = "";
  let completedTaskId = "";
  let user2TaskId = "";

  beforeAll(async () => {
    const u1 = await user1.post("/api/auth/signup").send({
      name: "Timer User 1",
      email: `timer-u1-${runId}@test.taskflow.local`,
      password,
    });
    user1Id = u1.body.data.user.id;

    const u2 = await user2.post("/api/auth/signup").send({
      name: "Timer User 2",
      email: `timer-u2-${runId}@test.taskflow.local`,
      password,
    });
    user2Id = u2.body.data.user.id;

    const t1 = await user1.post("/api/tasks").send({
      title: "Timer Task 1",
      status: "PENDING",
    });
    task1Id = t1.body.data.id;

    const t2 = await user1.post("/api/tasks").send({
      title: "Timer Task 2",
      status: "PENDING",
    });
    task2Id = t2.body.data.id;

    const tDone = await user1.post("/api/tasks").send({
      title: "Completed Task",
    });
    completedTaskId = tDone.body.data.id;
    await user1
      .patch(`/api/tasks/${completedTaskId}`)
      .send({ status: "COMPLETED" });

    const u2t = await user2.post("/api/tasks").send({
      title: "User 2 Task",
      status: "PENDING",
    });
    user2TaskId = u2t.body.data.id;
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

  it("GET /api/timer/active returns null when no timer is running", async () => {
    const res = await user1.get("/api/timer/active");
    expect(res.status).toBe(200);
    expect(res.body.data).toBeNull();
  });

  it("POST /api/tasks/:id/timer/start starts timer and moves PENDING task to IN_PROGRESS", async () => {
    const res = await user1.post(`/api/tasks/${task1Id}/timer/start`);
    expect(res.status).toBe(201);
    expect(res.body.data.taskId).toBe(task1Id);
    expect(res.body.data.taskTitle).toBe("Timer Task 1");
    expect(res.body.data.taskStatus).toBe("IN_PROGRESS");
    expect(res.body.data.isActive).toBe(true);
    expect(res.body.data.startTime).toBeDefined();
  });

  it("prevents starting a second timer for the same user (409)", async () => {
    const res = await user1.post(`/api/tasks/${task2Id}/timer/start`);
    expect(res.status).toBe(409);
    expect(res.body.code).toBe("ACTIVE_TIMER_EXISTS");
  });

  it("allows different users to run their own timers simultaneously", async () => {
    const res = await user2.post(`/api/tasks/${user2TaskId}/timer/start`);
    expect(res.status).toBe(201);
    expect(res.body.data.taskId).toBe(user2TaskId);

    const stopRes = await user2.post(`/api/tasks/${user2TaskId}/timer/stop`);
    expect(stopRes.status).toBe(200);
  });

  it("GET /api/timer/active persists across simulated refresh", async () => {
    const res = await user1.get("/api/timer/active");
    expect(res.status).toBe(200);
    expect(res.body.data).not.toBeNull();
    expect(res.body.data.taskId).toBe(task1Id);
    expect(res.body.data.taskStatus).toBe("IN_PROGRESS");
  });

  it("POST /api/tasks/:id/timer/stop stops active timer and prevents double stop (409)", async () => {
    const stopRes = await user1.post(`/api/tasks/${task1Id}/timer/stop`);
    expect(stopRes.status).toBe(200);
    expect(stopRes.body.data.taskId).toBe(task1Id);
    expect(stopRes.body.data.endTime).not.toBeNull();
    expect(typeof stopRes.body.data.duration).toBe("number");

    const secondStopRes = await user1.post(`/api/tasks/${task1Id}/timer/stop`);
    expect(secondStopRes.status).toBe(409);
    expect(secondStopRes.body.code).toBe("NO_ACTIVE_TIMER");

    const activeRes = await user1.get("/api/timer/active");
    expect(activeRes.status).toBe(200);
    expect(activeRes.body.data).toBeNull();

    // Task remains IN_PROGRESS after stopping timer
    const taskAfterStop = await user1.get(`/api/tasks/${task1Id}`);
    expect(taskAfterStop.status).toBe(200);
    expect(taskAfterStop.body.data.status).toBe("IN_PROGRESS");
  });

  it("handles concurrent timer start requests without creating duplicate active sessions", async () => {
    const [resA, resB] = await Promise.all([
      user1.post(`/api/tasks/${task1Id}/timer/start`),
      user1.post(`/api/tasks/${task2Id}/timer/start`),
    ]);

    const statuses = [resA.status, resB.status].sort((a, b) => a - b);
    expect(statuses).toEqual([201, 409]);

    const winnerTaskId = resA.status === 201 ? task1Id : task2Id;
    const stopWinner = await user1.post(`/api/tasks/${winnerTaskId}/timer/stop`);
    expect(stopWinner.status).toBe(200);
  });

  it("prevents starting a timer on a COMPLETED task", async () => {
    const res = await user1.post(`/api/tasks/${completedTaskId}/timer/start`);
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("TASK_COMPLETED");
  });

  it("includes totalSeconds on GET /api/tasks/:id", async () => {
    const res = await user1.get(`/api/tasks/${task1Id}`);
    expect(res.status).toBe(200);
    expect(typeof res.body.data.totalSeconds).toBe("number");
    expect(res.body.data.totalSeconds).toBeGreaterThanOrEqual(0);
  });
});
