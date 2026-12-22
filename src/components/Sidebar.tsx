export default function Sidebar() {
  return (
    <div className="lg:sticky top-0 h-screen w-1/2 flex flex-col justify-between">
      <h1>Ponciano Garcia Garrote | Full-stack developer | Data analyst</h1>
      <nav>
        <li className="hover:text-accent">
          <a href="#about">About</a>
        </li>
        <li className="hover:text-accent">
          <a href="#projects">Projects</a>
        </li>
        <li className="hover:text-accent">
          <a href="#experience">Experience</a>
        </li>
      </nav>
      <p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/pncgrc"
        >
          Github
        </a>
      </p>
      <p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/in/pncn-grc"
        >
          LinkedIn
        </a>
      </p>
      <p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="mailto:p.garciagarrote+portfolio@gmail.com"
        >
          Email
        </a>
      </p>
    </div>
  );
}
