type PillProps = {
  children: React.ReactNode;
  className?: string;
  opaque?: boolean;
};

export default function Pill({ children, className = "", opaque }: PillProps) {
  return (
    <span
      className={`rounded-full ${opaque ? "bg-background" : "bg-accent/10"} px-3 py-1 text-accent ${className}`}
    >
      {children}
    </span>
  );
}
