export const DAY_MS = 86_400_000;

/** Local calendar day as YYYY-MM-DD. Never UTC: the streak must follow the writer's day. */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseDay(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(key: string, n: number): string {
  const d = parseDay(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / DAY_MS);
}

export function longDate(key: string): string {
  return parseDay(key).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function shortDate(key: string): string {
  return parseDay(key).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function addDaysToDate(key: string, n: number): Date {
  const d = parseDay(key);
  d.setDate(d.getDate() + n);
  return d;
}
