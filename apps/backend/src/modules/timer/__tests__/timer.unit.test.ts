import { describe, expect, it, vi, beforeEach } from "vitest";
import { AppError } from "../../../middleware/errorHandler";

const { mockFindTaskFirst, mockFindTimeLogFirst, mockTransaction } =
  vi.hoisted(() => ({
    mockFindTaskFirst: vi.fn(),
    mockFindTimeLogFirst: vi.fn(),
    mockTransaction: vi.fn(),
  }));

vi.mock("@taskflow/db", async () => {
  const actual = await vi.importActual<typeof import("@taskflow/db")>("@taskflow/db");
  return {
    ...actual,
    prisma: {
      task: { findFirst: mockFindTaskFirst },
      timeLog: { findFirst: mockFindTimeLogFirst },
      $transaction: mockTransaction,
    },
  };
});

import { startTaskTimer } from "../timer.service";

describe("timer.service unit tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFindTaskFirst.mockResolvedValue({
      id: "task-1",
      title: "Test Task",
      status: "PENDING",
    });
    mockFindTimeLogFirst.mockResolvedValue(null);
  });

  it("maps Prisma P2028 transaction timeout to 503 TIMER_TRANSACTION_TIMEOUT", async () => {
    mockTransaction.mockRejectedValueOnce({
      code: "P2028",
      message: "Transaction API error: Unable to start a transaction in the given time.",
    });

    await expect(startTaskTimer("user-1", "task-1")).rejects.toMatchObject({
      statusCode: 503,
      code: "TIMER_TRANSACTION_TIMEOUT",
    });
  });

  it("maps concurrent unique constraint violation (23505) to 409 ACTIVE_TIMER_EXISTS", async () => {
    mockTransaction.mockRejectedValueOnce({
      code: "23505",
      message: "duplicate key value violates unique constraint",
    });

    await expect(startTaskTimer("user-1", "task-1")).rejects.toThrow(AppError);
    mockTransaction.mockRejectedValueOnce({ code: "23505" });
    await expect(startTaskTimer("user-1", "task-1")).rejects.toMatchObject({
      statusCode: 409,
      code: "ACTIVE_TIMER_EXISTS",
    });
  });

  it("rejects starting a timer on a task not owned by the user with 404", async () => {
    mockFindTaskFirst.mockResolvedValueOnce(null);

    await expect(startTaskTimer("user-2", "task-1")).rejects.toMatchObject({
      statusCode: 404,
      code: "NOT_FOUND",
    });
    expect(mockTransaction).not.toHaveBeenCalled();
  });
});
