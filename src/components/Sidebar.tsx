export default function Sidebar() {
  return (
    <header className="flex flex-col py-6 lg:sticky lg:top-0 lg:h-screen lg:w-1/2 lg:justify-between">
      <div>
        <h1>Ponciano Garcia Garrote</h1>
        <p>Full-Stack Developer | Data Analyst</p>
        <p>I build full-stack apps and understand the data behind them</p>
        <nav>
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
      </div>
      <ul>
        <li>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/pncgrc"
            className="hover:text-accent"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.linkedin.com/in/pncn-grc"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="mailto:p.garciagarrote+portfolio@gmail.com"
            className="hover:text-accent"
          >
            Email
          </a>
        </li>
      </ul>
    </header>
  );
}
