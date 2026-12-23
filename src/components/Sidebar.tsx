import LinkButton from "@/components/LinkButton";
import Separator from "@/components/Separator";

export default function Sidebar() {
  return (
    <header className="flex flex-col lg:sticky lg:top-0 lg:w-1/3 lg:self-start lg:pt-2">
      <h1>Ponciano Garcia Garrote</h1>
      <p>
        Full-Stack Developer <Separator /> Data Analyst
      </p>
      <p className="text-muted">
        I build full-stack apps and understand the data behind them
      </p>
      <nav className="mt-4 text-muted">
        <ul>
          <li>
            <a href="#about" className="block hover:text-accent">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="block hover:text-accent">
              Projects
            </a>
          </li>
          <li>
            <a href="#experience" className="block hover:text-accent">
              Experience
            </a>
          </li>
        </ul>
      </nav>
      <div className="mt-4 flex flex-wrap gap-4">
        <LinkButton href="https://github.com/pncgrc" newTab>
          GitHub
        </LinkButton>
        <LinkButton href="https://www.linkedin.com/in/pncn-grc" newTab>
          LinkedIn
        </LinkButton>
        <LinkButton href="mailto:p.garciagarrote+portfolio@gmail.com">
          Contact me
        </LinkButton>
      </div>
    </header>
  );
}
