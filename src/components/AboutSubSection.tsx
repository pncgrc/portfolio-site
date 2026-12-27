import { LucideIcon } from "lucide-react";

type AboutSubSectionProps = {
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
};

export default function AboutSubSection({
  title,
  icon: Icon,
  children,
}: AboutSubSectionProps) {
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
