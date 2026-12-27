import ParagraphMuted from "@/components/ParagraphMuted";
import Pill from "@/components/Pill";
import PillList from "@/components/PillList";
import type { Project } from "@/types/project";
import LinkButton from "@/components/LinkButton";
import GitHubIcon from "@/components/icons/GitHubIcon";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const cover = project.screenshots?.[0];

  return (
    <article className="relative flex flex-col overflow-hidden rounded-lg border-border bg-surface transition-shadow ease-in-out hover:shadow-lg hover:shadow-accent/40">
      {cover && (
        <Image
          src={cover.image}
          alt={`Screenshot of ${cover.alt}`}
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-video max-h-60 w-full object-cover object-top"
        />
      )}
      <Pill className="absolute top-4 right-4 capitalize" opaque>
        {project.context}
      </Pill>
      <div className="flex flex-col gap-4 p-4">
        <h3 className="text-xl">{project.title}</h3>
        <ParagraphMuted>{project.summary}</ParagraphMuted>
        <PillList skillList={project.stack} />
        <div className="flex flex-col gap-4 lg:flex-row">
          {project.links?.github && (
            <LinkButton
              href={project.links?.github}
              newTab
              ariaLabel={`${project.title} on GitHub`}
            >
              <GitHubIcon className="size-5" aria-hidden="true" />
              GitHub
            </LinkButton>
          )}

          {project.links?.live && (
            <LinkButton
              href={project.links?.live}
              newTab
              ariaLabel={`${project.title} live app`}
            >
              <ExternalLink className="size-5" aria-hidden="true" />
              Live app
            </LinkButton>
          )}
        </div>
      </div>
    </article>
  );
}
