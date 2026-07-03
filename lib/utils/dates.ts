import { startOfWeek, endOfWeek, subWeeks, format } from "date-fns";

export function getCurrentWeekStart(): Date {
  return startOfWeek(new Date(), { weekStartsOn: 1 });
}

export function getCurrentWeekEnd(): Date {
  return endOfWeek(new Date(), { weekStartsOn: 1 });
}

export function getWeekRange(weeksAgo: number = 0): { start: Date; end: Date } {
  const now = new Date();
  const weekStart = startOfWeek(subWeeks(now, weeksAgo), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(subWeeks(now, weeksAgo), { weekStartsOn: 1 });
  return { start: weekStart, end: weekEnd };
}

export function formatDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatWeekLabel(date: Date): string {
  return format(date, "MMM d, yyyy");
}
