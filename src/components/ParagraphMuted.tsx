type ParagraphMutedProps = {
  children?: React.ReactNode;
};

export default function ParagraphMuted({ children }: ParagraphMutedProps) {
  return <p className="text-muted">{children}</p>;
}
