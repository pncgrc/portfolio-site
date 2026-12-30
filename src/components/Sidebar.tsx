import GitHubIcon from "@/components/icons/GitHubIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";
import LinkButton from "@/components/LinkButton";
import NavLinks from "@/components/NavLinks";
import ParagraphMuted from "@/components/ParagraphMuted";
import Separator from "@/components/Separator";
import { Mail } from "lucide-react";
import { siteLinks } from "@/data/site";

export default function Sidebar() {
  return (
    <header className="mb-6 flex flex-col lg:sticky lg:top-4 lg:mb-0 lg:w-1/3 lg:self-start">
      <h1 className="text-4xl lg:text-5xl">Ponciano Garcia Garrote</h1>
      <p className="text-xl">
        Full-Stack Developer <Separator /> Data Analyst
      </p>
      <ParagraphMuted>
        I build full-stack apps and understand the data behind them
      </ParagraphMuted>
      <NavLinks />
      <div className="mt-4 flex gap-4">
        <LinkButton
          href={siteLinks.socials.github}
          newTab
          ariaLabel="GitHub"
          className="flex-1 sm:flex-none"
        >
          <GitHubIcon className="size-6" aria-hidden="true" />
        </LinkButton>
        <LinkButton
          href={siteLinks.socials.linkedin}
          newTab
          ariaLabel="LinkedIn"
          className="flex-1 sm:flex-none"
        >
          <LinkedInIcon className="size-6" aria-hidden="true" />
        </LinkButton>
        <LinkButton
          href={`mailto:${siteLinks.email}`}
          ariaLabel="Email me"
          className="flex-1 sm:flex-none"
        >
          <Mail className="size-6" aria-hidden="true" />
        </LinkButton>
      </div>
    </header>
  );
}
