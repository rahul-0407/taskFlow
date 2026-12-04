import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { prisma } from "@taskflow/db";
import { app } from "../../../app";

describe("Auth API", () => {
  const testRunId = randomUUID();
  const email = `AuthTest-${testRunId}@test.taskflow.local`;
  const normalizedEmail = email.toLowerCase();
  const password = "SecurePassword123!";
  const createdUserIds: string[] = [];

  afterAll(async () => {
    if (createdUserIds.length > 0) {
      await prisma.user.deleteMany({
        where: { id: { in: createdUserIds } },
      });
    }
    await prisma.$disconnect();
  });

  it("GET /api/health returns 200 and database connected", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.database).toBe("connected");
  });

  it("POST /api/auth/signup creates a user, normalizes email, and sets HTTP-only cookie", async () => {
    const res = await request(app).post("/api/auth/signup").send({
      name: "John Doe",
      email: `  ${email}  `,
      password,
    });

    expect(res.status).toBe(201);
    expect(res.body.data.user.email).toBe(normalizedEmail);
    expect(res.body.data.user.name).toBe("John Doe");
    expect(res.body.data.user.passwordHash).toBeUndefined();
    expect(res.body.data.token).toBeUndefined();

    const setCookie = res.headers["set-cookie"];
    expect(setCookie).toBeDefined();
    expect(setCookie?.[0]).toContain("HttpOnly");
    expect(setCookie?.[0]).toContain("SameSite=Lax");

    createdUserIds.push(res.body.data.user.id);
  });

  it("POST /api/auth/signup returns 409 for duplicate email", async () => {
    const res = await request(app).post("/api/auth/signup").send({
      name: "John Duplicate",
      email: normalizedEmail,
      password,
    });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("EMAIL_ALREADY_EXISTS");
  });

  it("POST /api/auth/login authenticates user and sets HTTP-only cookie", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: normalizedEmail,
      password,
    });

    expect(res.status).toBe(200);
    expect(res.body.data.user.email).toBe(normalizedEmail);
    expect(res.body.data.user.passwordHash).toBeUndefined();
    expect(res.body.data.token).toBeUndefined();
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("POST /api/auth/login returns 401 for incorrect credentials", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: normalizedEmail,
      password: "WrongPassword123!",
    });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Invalid email or password");
    expect(res.body.code).toBe("INVALID_CREDENTIALS");
  });

  it("GET /api/auth/me returns 401 without authentication", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
    expect(res.body.code).toBe("UNAUTHORIZED");
  });

  it("GET /api/auth/me returns 401 with an invalid token", async () => {
    const res = await request(app)
      .get("/api/auth/me")
      .set("Cookie", ["taskflow_token=invalid.jwt.token"]);

    expect(res.status).toBe(401);
    expect(res.body.code).toBe("UNAUTHORIZED");
  });

  it("GET /api/auth/me returns user when authenticated and POST /api/auth/logout clears cookie", async () => {
    const agent = request.agent(app);

    const loginRes = await agent.post("/api/auth/login").send({
      email: normalizedEmail,
      password,
    });
    expect(loginRes.status).toBe(200);

    const meRes = await agent.get("/api/auth/me");
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.email).toBe(normalizedEmail);

    const logoutRes = await agent.post("/api/auth/logout");
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.headers["set-cookie"]?.[0]).toContain("Expires=Thu, 01 Jan 1970");

    const meAfterLogout = await agent.get("/api/auth/me");
    expect(meAfterLogout.status).toBe(401);
  });
});
