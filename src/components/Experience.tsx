import LabeledRowExperience from "@/components/LabeledRowExperience";
import LinkButton from "@/components/LinkButton";
import ParagraphMuted from "@/components/ParagraphMuted";
import PillList from "@/components/PillList";
import Section from "@/components/Section";
import Separator from "@/components/Separator";
import BulletList from "@/components/BulletList";
import { getExperience } from "@/data/experience";
import { FileUser } from "lucide-react";
import { siteLinks } from "@/data/site";

export default async function Experience() {
  const experienceData = await getExperience();

  return (
    <Section id="experience" title="Experience">
      <ol className="flex flex-col gap-6">
        {experienceData.map((item) => (
          <li key={`${item.company}-${item.start}`}>
            <LabeledRowExperience start={item.start} end={item.end}>
              <div className="flex flex-col gap-4">
                <h3 className="text-xl text-foreground">
                  {item.role} <Separator /> {item.company}
                </h3>
                <ParagraphMuted>{item.location}</ParagraphMuted>
                {item.notes?.map((note) => (
                  <ParagraphMuted key={note}>{note}</ParagraphMuted>
                ))}
                <BulletList listItems={item.highlights} />
                {item.skills && <PillList skillList={item.skills} />}
              </div>
            </LabeledRowExperience>
          </li>
        ))}
      </ol>

      <LinkButton
        href={siteLinks.cvHref}
        newTab
        className="md:ml-48 md:self-start"
      >
        <FileUser className="size-6" aria-hidden="true" />
        View CV
      </LinkButton>
    </Section>
  );
}
