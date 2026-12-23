type ParagraphMutedProps = {
  text?: string;
  children?: React.ReactNode;
};

export default function ParagraphMuted({
  text,
  children,
}: ParagraphMutedProps) {
  return (
    <p className="text-muted">
      {text}
      {children}
    </p>
  );
}
