type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="flex scroll-mt-4 flex-col gap-8">
      <h2 className="text-3xl">{title}</h2>
      {children}
    </section>
  );
}
