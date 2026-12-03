// Streak and calendar helpers. Days are "YYYY-MM-DD" strings in India time (IST),
// matching the day the database stores for each activity.

const TZ = "Asia/Kolkata";

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });

/** Today's date in IST as YYYY-MM-DD. */
export function todayKey(now: Date = new Date()): string {
  return dayFormat.format(now);
}

/** Adds whole days to a YYYY-MM-DD key (calendar math in UTC, so no DST surprises). */
export function addDays(key: string, days: number): string {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** 0 = Sunday ... 6 = Saturday */
export function weekday(key: string): number {
  return new Date(`${key}T00:00:00Z`).getUTCDay();
}

export type StreakStats = {
  current: number;
  longest: number;
  activeDays: number;
  doneToday: boolean;
};

/**
 * LeetCode/GitHub style streak: consecutive days with at least one activity.
 * If today has no activity yet, the streak is still alive when yesterday had one.
 */
export function computeStreak(days: Iterable<string>, today: string): StreakStats {
  const set = new Set(days);
  const doneToday = set.has(today);

  let current = 0;
  let cursor = doneToday ? today : addDays(today, -1);
  while (set.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }

  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const day of [...set].sort()) {
    run = prev !== null && addDays(prev, 1) === day ? run + 1 : 1;
    if (run > longest) longest = run;
    prev = day;
  }

  return { current, longest, activeDays: set.size, doneToday };
}

export type CalendarCell = { key: string; count: number; future: boolean };

/** GitHub-style grid: `weeks` columns of 7 days (Sun..Sat), ending with the week that contains today. */
export function buildCalendar(counts: Map<string, number>, today: string, weeks = 53): CalendarCell[][] {
  const start = addDays(today, -weekday(today) - (weeks - 1) * 7);
  const grid: CalendarCell[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: CalendarCell[] = [];
    for (let d = 0; d < 7; d++) {
      const key = addDays(start, w * 7 + d);
      col.push({ key, count: counts.get(key) ?? 0, future: key > today });
    }
    grid.push(col);
  }
  return grid;
}

/** 0..4 colour level for a day's activity count. */
export function level(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}
