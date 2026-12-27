type TextLinkProps = {
  href: string;
  newTab?: boolean;
  ariaLabel?: string;
  children: React.ReactNode;
};

export default function TextLink({
  href,
  newTab,
  ariaLabel,
  children,
}: TextLinkProps) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="inline-flex gap-2 text-xl transition-colors duration-200 ease-in-out hover:text-accent"
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
