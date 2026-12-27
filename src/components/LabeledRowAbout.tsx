import type { LucideIcon } from "lucide-react";

type LabeledRowAboutProps = {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
};

export default function LabeledRowAbout({
  title,
  icon: Icon,
  children,
}: LabeledRowAboutProps) {
  return (
    <div className="gap-4 md:flex md:items-start">
      <h3 className="inline-flex min-w-44 gap-2 text-xl md:justify-end">
        {Icon && <Icon className="size-6" aria-hidden="true" />}
        {title}
      </h3>
      {children}
    </div>
  );
}
