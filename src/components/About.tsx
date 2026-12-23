import Image from "next/image";
import headshot from "@/images/headshot.png";
import Pill from "@/components/Pill";
import Separator from "@/components/Separator";
import LinkButton from "@/components/LinkButton";
import AboutSubSection from "@/components/AboutSubSection";
import ParagraphMuted from "@/components/ParagraphMuted";
import { FileUser, GraduationCap, Languages, Layers } from "lucide-react";

const coreStack = [
  "TypeScript",
  "React",
  "Next.js",
  "C#/.NET",
  "Node.js",
  "Fastify",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
];

export default function About() {
  return (
    <section id="about" className="mt-8 flex flex-col gap-8 lg:mt-0 lg:pt-2">
      <h2 className="text-3xl">About</h2>
      <div className="gap-4 md:flex md:items-start">
        <Image
          src={headshot}
          alt="Portrait of Ponciano Garcia Garrote"
          width={176}
          className="mb-6 shrink-0 rounded-lg md:mb-0"
        />
        <div className="flex-1 space-y-4">
          <ParagraphMuted>
            I’m a full-stack developer from Antwerp. During my internship at
            jstack I worked on Reacher, a purpose-built CRM for a B2B
            lead-generation agency. I built a sales KPI dashboard that tracks
            each caller’s performance against their daily targets, from database
            to UI: Fastify endpoints and Prisma/PostgreSQL queries on the
            backend, React and Next.js on the frontend. I used Claude Code for
            planning and prototyping, reviewed every change myself and
            deliberately wrote parts by hand to really understand the codebase.
          </ParagraphMuted>
          <ParagraphMuted>
            Before that I spent seven years in retail stock management at Tommy
            Hilfiger and HUGO BOSS, where I analysed sales and stock data to
            decide what to reorder, what to move and what to change in the
            store. That’s where my interest in data comes from. I completed my
            associate degree in Programming magna cum laude in evening classes
            while working full time.
          </ParagraphMuted>

          <ParagraphMuted>
            I do my best work in a team that’s on the same page, builds fast and
            challenges each other to make the best possible product. Next step:
            keep working full stack, growing towards more data-related work.
          </ParagraphMuted>
          <LinkButton href="/cv/en/Ponciano_Garcia_Garrote_CV.pdf" newTab>
            <FileUser className="size-6" aria-hidden="true" />
            View CV
          </LinkButton>
        </div>
      </div>
      <AboutSubSection title="Skills" icon={Layers}>
        <ul className="flex flex-wrap gap-2">
          {coreStack.map((item) => (
            <li key={item}>
              <Pill>{item}</Pill>
            </li>
          ))}
        </ul>
      </AboutSubSection>
      <AboutSubSection title="Education" icon={GraduationCap}>
        <div>
          <ParagraphMuted>
            <span className="text-foreground">
              AP Hogeschool <Separator /> Graduaat Programmeren (evening
              program)
            </span>{" "}
            <Separator /> 2023–2026
          </ParagraphMuted>
          <ParagraphMuted>
            Magna cum laude (<span className="text-foreground">82%</span>){" "}
            <Separator /> Completed all coursework and evening classes alongside
            full-time work
          </ParagraphMuted>
        </div>
      </AboutSubSection>
      <AboutSubSection title="Languages" icon={Languages}>
        <ParagraphMuted>
          Dutch and Spanish (native), English (fluent), French (intermediate),
          German (basic)
        </ParagraphMuted>
      </AboutSubSection>
    </section>
  );
}
