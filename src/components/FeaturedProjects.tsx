import TextLink from "@/components/TextLink";
import ProjectList from "@/components/ProjectList";
import Section from "@/components/Section";
import { getFeaturedProjects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

export default async function FeaturedProjects() {
  const featuredProjects = await getFeaturedProjects();
  return (
    <Section id="projects" title="Projects">
      <ProjectList projects={featuredProjects} />
      <TextLink href="#projects">
        Check out all my projects{" "}
        <ArrowRight className="size-6" aria-hidden="true" />
      </TextLink>
    </Section>
  );
}
