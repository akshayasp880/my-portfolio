import type { ReactElement } from "react";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./social-icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function ResumeButton({ header = false }: { readonly header?: boolean }): ReactElement {
  if (profile.resume === null) {
    return (
      <Button variant={header ? "header" : "heroOutline"} disabled title="Resume PDF pending">
        <Download />
        Download Resume
      </Button>
    );
  }
  return (
    <Button variant={header ? "header" : "heroOutline"} asChild>
      <a href={profile.resume} download="Akshay-Sudam-Pawar-Resume.pdf">
        <Download />
        {header ? "Resume" : "Download My Resume"}
      </a>
    </Button>
  );
}

export function SocialLinks(): ReactElement {
  return (
    <>
      <Button variant="ghost" size="icon" asChild>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <a href={`mailto:${profile.email}`} aria-label="Email Akshay" title="Email">
          <Mail size={17} />
        </a>
      </Button>
    </>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
}): ReactElement {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-heading">{title}</h2>
      {description !== undefined && <p className="section-description">{description}</p>}
    </div>
  );
}

export function Tags({ items }: { readonly items: ReadonlyArray<string> }): ReactElement {
  return (
    <div className="tags">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

export function ExternalLink({
  href,
  label,
}: {
  readonly href: string;
  readonly label: string;
}): ReactElement {
  return (
    <a className="contact-link" href={href} target="_blank" rel="noopener noreferrer">
      <span>{label}</span>
      <ArrowUpRight size={15} />
    </a>
  );
}
