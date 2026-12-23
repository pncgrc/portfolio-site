type LinkButtonProps = {
  href: string;
  newTab?: boolean;
  children: React.ReactNode;
};

export default function LinkButton({
  href,
  newTab = false,
  children,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="rounded-lg border border-muted px-5 py-2 text-foreground transition-colors duration-200 ease-in-out hover:border-accent hover:bg-accent/10 hover:text-accent"
    >
      {children}
    </a>
  );
}
