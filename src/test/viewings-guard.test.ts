import { describe, expect, it } from "vitest";
import { isRateLimited, isValidToken, looksLikeBot } from "@/lib/viewings.guard";

const now = 1_800_000_000_000;
const min = 60_000;

describe("booking form abuse protection", () => {
  it("allows a 4th attempt only after 10 minutes", () => {
    expect(isRateLimited([now - 1 * min, now - 2 * min], now)).toBe(false);
    expect(isRateLimited([now - 1 * min, now - 2 * min, now - 3 * min], now)).toBe(true);
    expect(isRateLimited([now - 11 * min, now - 12 * min, now - 13 * min], now)).toBe(false);
  });
  it("blocks after 10 attempts in a day", () => {
    const ten = Array.from({ length: 10 }, (_, i) => now - (i + 1) * 60 * min);
    expect(isRateLimited(ten, now)).toBe(true);
    expect(isRateLimited(ten.slice(1), now)).toBe(false);
  });
  it("rejects a filled hidden field", () => {
    expect(looksLikeBot("http://spam", now - 10_000, now)).toBe(true);
  });
  it("rejects forms sent in under 3 seconds", () => {
    expect(looksLikeBot("", now - 1_000, now)).toBe(true);
    expect(looksLikeBot("", now - 5_000, now)).toBe(false);
  });
  it("requires a valid one-time form code", () => {
    expect(isValidToken("not-a-token")).toBe(false);
    expect(isValidToken("3f2b8c1e-4d5a-4b6c-9d7e-1a2b3c4d5e6f")).toBe(true);
  });
});
