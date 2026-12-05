import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";

describe("Tasks API", () => {
  const runId = randomUUID();
  const password = "SecurePassword123!";
  const user1Agent = request.agent(app);
  const user2Agent = request.agent(app);
  let user1Id = "";
  let user2Id = "";
  let createdTaskId = "";

  beforeAll(async () => {
    const res1 = await user1Agent.post("/api/auth/signup").send({
      name: "Task User 1",
      email: `tasks-u1-${runId}@test.taskflow.local`,
      password,
    });
    user1Id = res1.body.data.user.id;

    const res2 = await user2Agent.post("/api/auth/signup").send({
      name: "Task User 2",
      email: `tasks-u2-${runId}@test.taskflow.local`,
      password,
    });
    user2Id = res2.body.data.user.id;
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

  it("POST /api/tasks enforces PENDING status even if client sends COMPLETED, and ignores client userId", async () => {
    const res = await user1Agent.post("/api/tasks").send({
      title: "Complete TaskFlow backend",
      description: "Implement authentication and task APIs",
      status: "COMPLETED",
      userId: user2Id,
    });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("Complete TaskFlow backend");
    expect(res.body.data.status).toBe("PENDING");
    expect(res.body.data.userId).toBe(user1Id);
    expect(res.body.data.completedAt).toBeNull();

    createdTaskId = res.body.data.id;
  });

  it("GET /api/tasks returns paginated tasks scoped to the authenticated user", async () => {
    const createdSecond = await user1Agent.post("/api/tasks").send({
      title: "Write Vitest integration tests",
      description: "Verify CRUD and ownership",
    });
    await user1Agent
      .patch(`/api/tasks/${createdSecond.body.data.id}`)
      .send({ status: "IN_PROGRESS" });

    const res = await user1Agent.get("/api/tasks?page=1&limit=10");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(2);
    expect(res.body.meta.total).toBe(2);
    expect(res.body.meta.page).toBe(1);

    const user2List = await user2Agent.get("/api/tasks");
    expect(user2List.status).toBe(200);
    expect(user2List.body.data.length).toBe(0);
  });

  it("GET /api/tasks supports filtering by status and searching title/description", async () => {
    const statusRes = await user1Agent.get("/api/tasks?status=IN_PROGRESS");
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.data.length).toBe(1);
    expect(statusRes.body.data[0].title).toBe("Write Vitest integration tests");

    const searchRes = await user1Agent.get("/api/tasks?search=authentication");
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.length).toBe(1);
    expect(searchRes.body.data[0].id).toBe(createdTaskId);
  });

  it("GET /api/tasks/:id returns 200 for owner and 404 for another user", async () => {
    const ownerRes = await user1Agent.get(`/api/tasks/${createdTaskId}`);
    expect(ownerRes.status).toBe(200);
    expect(ownerRes.body.data.id).toBe(createdTaskId);

    const otherRes = await user2Agent.get(`/api/tasks/${createdTaskId}`);
    expect(otherRes.status).toBe(404);
    expect(otherRes.body.code).toBe("NOT_FOUND");
  });

  it("PATCH /api/tasks/:id updates fields, sets completedAt on COMPLETED, and blocks reopening", async () => {
    const completeRes = await user1Agent
      .patch(`/api/tasks/${createdTaskId}`)
      .send({
        title: "Complete TaskFlow backend v2",
        status: "COMPLETED",
      });

    expect(completeRes.status).toBe(200);
    expect(completeRes.body.data.title).toBe("Complete TaskFlow backend v2");
    expect(completeRes.body.data.status).toBe("COMPLETED");
    expect(completeRes.body.data.completedAt).not.toBeNull();

    const completedAtTimestamp = completeRes.body.data.completedAt;
    const unrelatedEditRes = await user1Agent
      .patch(`/api/tasks/${createdTaskId}`)
      .send({
        title: "Complete TaskFlow backend v3",
      });

    expect(unrelatedEditRes.status).toBe(200);
    expect(unrelatedEditRes.body.data.status).toBe("COMPLETED");
    expect(unrelatedEditRes.body.data.completedAt).toBe(completedAtTimestamp);

    const reopenRes = await user1Agent
      .patch(`/api/tasks/${createdTaskId}`)
      .send({
        status: "IN_PROGRESS",
      });

    expect(reopenRes.status).toBe(400);
    expect(reopenRes.body.code).toBe("TASK_COMPLETED");

    const revertPendingRes = await user1Agent
      .patch(`/api/tasks/${createdTaskId}`)
      .send({
        status: "PENDING",
      });

    expect(revertPendingRes.status).toBe(400);
    expect(revertPendingRes.body.code).toBe("TASK_COMPLETED");

    const otherUpdateRes = await user2Agent
      .patch(`/api/tasks/${createdTaskId}`)
      .send({ title: "Hijacked" });
    expect(otherUpdateRes.status).toBe(404);
  });

  it("PATCH /api/tasks/:id blocks reverting to PENDING after a timer starts and stops active timer on COMPLETED", async () => {
    const createRes = await user1Agent.post("/api/tasks").send({
      title: "Timer transition task",
    });
    expect(createRes.status).toBe(201);
    const taskId = createRes.body.data.id as string;

    const startRes = await user1Agent.post(`/api/tasks/${taskId}/timer/start`);
    expect(startRes.status).toBe(201);
    expect(startRes.body.data.taskStatus).toBe("IN_PROGRESS");

    const revertRes = await user1Agent
      .patch(`/api/tasks/${taskId}`)
      .send({ status: "PENDING" });
    expect(revertRes.status).toBe(400);
    expect(revertRes.body.code).toBe("INVALID_STATUS_TRANSITION");

    const completeRes = await user1Agent
      .patch(`/api/tasks/${taskId}`)
      .send({ status: "COMPLETED" });
    expect(completeRes.status).toBe(200);
    expect(completeRes.body.data.status).toBe("COMPLETED");
    expect(completeRes.body.data.hasTimeLogs).toBe(true);

    const activeRes = await user1Agent.get("/api/timer/active");
    expect(activeRes.status).toBe(200);
    expect(activeRes.body.data).toBeNull();
  });

  it("DELETE /api/tasks/:id returns 409 when task has an active timer, and succeeds once timer ends", async () => {
    const activeLog = await prisma.timeLog.create({
      data: {
        userId: user1Id,
        taskId: createdTaskId,
        startTime: new Date(),
      },
    });

    const conflictRes = await user1Agent.delete(`/api/tasks/${createdTaskId}`);
    expect(conflictRes.status).toBe(409);
    expect(conflictRes.body.code).toBe("ACTIVE_TIMER_EXISTS");

    await prisma.timeLog.update({
      where: { id: activeLog.id },
      data: { endTime: new Date(), duration: 60 },
    });

    const otherDeleteRes = await user2Agent.delete(
      `/api/tasks/${createdTaskId}`
    );
    expect(otherDeleteRes.status).toBe(404);

    const deleteRes = await user1Agent.delete(`/api/tasks/${createdTaskId}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.data.id).toBe(createdTaskId);

    const afterDeleteRes = await user1Agent.get(`/api/tasks/${createdTaskId}`);
    expect(afterDeleteRes.status).toBe(404);
  });
});
