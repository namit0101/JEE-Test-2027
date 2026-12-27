// Server-anchored exam clock. The browser clock is only used to measure
// elapsed time since the last server timestamp, so changing the PC clock or
// refreshing the page cannot extend the exam.

export function createServerClock(serverNowIso, localNowMs = Date.now()) {
  let offset = new Date(serverNowIso).getTime() - localNowMs;
  return {
    now: (local = Date.now()) => local + offset,
    resync(serverIso, local = Date.now()) { offset = new Date(serverIso).getTime() - local; },
    get offset() { return offset; },
  };
}

export function remainingMs(expiresAtIso, clock, local = Date.now()) {
  return Math.max(0, new Date(expiresAtIso).getTime() - clock.now(local));
}

export function formatHMS(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}
