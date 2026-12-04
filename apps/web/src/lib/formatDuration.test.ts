import { describe, expect, it } from "bun:test";
import {
  calculateElapsedSeconds,
  formatCompactDuration,
  formatElapsedHHMMSS,
  getLocalDateYYYYMMDD,
} from "./formatDuration";

describe("formatDuration", () => {
  it("calculates elapsed seconds from ISO start timestamp", () => {
    const start = "2026-12-05T10:00:00.000Z";
    const now = new Date("2026-12-05T10:05:42.900Z").getTime();
    expect(calculateElapsedSeconds(start, now)).toBe(342);
  });

  it("clamps negative or invalid timestamps to 0", () => {
    const future = "2026-12-05T12:00:00.000Z";
    const now = new Date("2026-12-05T10:00:00.000Z").getTime();
    expect(calculateElapsedSeconds(future, now)).toBe(0);
    expect(calculateElapsedSeconds("not-a-date", now)).toBe(0);
  });

  it("formats elapsed seconds as HH:MM:SS including long sessions", () => {
    expect(formatElapsedHHMMSS(0)).toBe("00:00:00");
    expect(formatElapsedHHMMSS(65)).toBe("00:01:05");
    expect(formatElapsedHHMMSS(3661)).toBe("01:01:01");
    expect(formatElapsedHHMMSS(360000)).toBe("100:00:00");
  });

  it("formats compact durations and timezone-aware YYYY-MM-DD dates", () => {
    expect(formatCompactDuration(45)).toBe("45s");
    expect(formatCompactDuration(1500)).toBe("25m");
    expect(formatCompactDuration(5100)).toBe("1h 25m");

    const utcMidnight = new Date("2026-12-01T20:00:00.000Z");
    expect(getLocalDateYYYYMMDD(utcMidnight, "UTC")).toBe("2026-12-01");
    expect(getLocalDateYYYYMMDD(utcMidnight, "Asia/Kolkata")).toBe("2026-12-02");
  });
});
