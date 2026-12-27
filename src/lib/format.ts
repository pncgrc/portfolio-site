import type { YearMonth } from "@/types/experience";

const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatYearMonth(value: YearMonth): string {
  return monthYear.format(new Date(value));
}
