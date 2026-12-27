import { formatYearMonth } from "@/lib/format";
import type { YearMonth } from "@/types/experience";

type LabeledRowExperienceProps = {
  start: YearMonth;
  end?: YearMonth;
  children: React.ReactNode;
};

export default function LabeledRowExperience({
  start,
  end,
  children,
}: LabeledRowExperienceProps) {
  return (
    <div className="gap-4 md:flex md:items-start">
      <p className="inline-flex min-w-44 gap-2 text-base md:justify-end">
        <time dateTime={start}>{formatYearMonth(start)}</time>–
        {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : "Present"}
      </p>
      {children}
    </div>
  );
}
