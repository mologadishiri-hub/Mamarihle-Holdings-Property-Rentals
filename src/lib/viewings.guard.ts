// Pure, testable anti-abuse rules for the public viewing form.
export const RATE_LIMITS = [
  { windowMs: 10 * 60 * 1000, max: 3 },
  { windowMs: 24 * 60 * 60 * 1000, max: 10 },
] as const;
export const MIN_FILL_MS = 3000;
export const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
export const RATE_LIMIT_MESSAGE =
  "You've sent several requests recently. Please try again later or message us on WhatsApp.";
export const BOT_MESSAGE =
  "We couldn't submit your request. Please wait a moment and try again, or message us on WhatsApp.";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const isValidToken = (t: string) => UUID.test(t);

/** True when the submission looks automated (hidden field filled or sent too fast). */
export function looksLikeBot(honeypot: string, formStartedAt: number, now: number): boolean {
  if (honeypot.trim().length > 0) return true;
  if (!Number.isFinite(formStartedAt) || formStartedAt <= 0) return true;
  const elapsed = now - formStartedAt;
  return elapsed < MIN_FILL_MS || elapsed > 24 * 60 * 60 * 1000;
}

/** True when previous attempt timestamps (ms) already reach a limit. */
export function isRateLimited(attempts: number[], now: number): boolean {
  return RATE_LIMITS.some(
    ({ windowMs, max }) => attempts.filter((t) => now - t < windowMs).length >= max,
  );
}
