type ParagraphMutedProps = {
  className?: string;
  children?: React.ReactNode;
};

export default function ParagraphMuted({
  className = "",
  children,
}: ParagraphMutedProps) {
  return <p className={`text-muted ${className}`}>{children}</p>;
}
