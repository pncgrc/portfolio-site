type PillProps = {
  children: React.ReactNode;
};

export default function Pill({ children }: PillProps) {
  return (
    <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">
      {children}
    </span>
  );
}
