type AboutSubSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function AboutSubSection({
  title,
  children,
}: AboutSubSectionProps) {
  return (
    <div className="gap-4 md:flex md:items-start">
      <h3 className="min-w-44 md:text-right">{title}</h3>
      {children}
    </div>
  );
}
