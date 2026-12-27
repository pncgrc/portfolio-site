type LinkButtonProps = {
  href: string;
  newTab?: boolean;
  ariaLabel?: string;
  className?: string;
  children: React.ReactNode;
};

export default function LinkButton({
  href,
  newTab = false,
  ariaLabel,
  className = "",
  children,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-muted px-5 py-2 text-foreground transition-colors duration-200 ease-in-out hover:border-accent hover:bg-accent/10 hover:text-accent ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
