import LinkButton from "@/components/LinkButton";
import ParagraphMuted from "@/components/ParagraphMuted";
import { Mail } from "lucide-react";
import { siteLinks } from "@/data/site";
import Copyright from "@/components/Copyright";

export default function Footer() {
  return (
    <footer id="contact" className="flex scroll-mt-4 flex-col gap-4">
      <h2 className="text-3xl">Get in touch</h2>
      <ParagraphMuted>
        I’m looking for a full-stack developer role in or around Antwerp,
        on-site or hybrid. I’m also open to data analyst roles, so feel free to
        email me.
      </ParagraphMuted>
      <LinkButton
        href={`mailto:${siteLinks.email}`}
        ariaLabel="Email me"
        className="flex-1 sm:flex-none lg:self-start"
      >
        <Mail className="size-6" aria-hidden="true" />
        Say hello
      </LinkButton>
      <ParagraphMuted>{siteLinks.email}</ParagraphMuted>
      <Copyright />
    </footer>
  );
}
