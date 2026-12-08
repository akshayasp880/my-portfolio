import { useState } from "react";
import type { ReactElement } from "react";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  Cpu,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
  Mic,
  Phone,
  Server,
  Sparkles,
  Trophy,
  Workflow,
  Wrench,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  achievements,
  credentials,
  education,
  experiences,
  exploring,
  interests,
  profile,
  sectionCopy,
  skillGroups,
} from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./social-icons";
import { SectionHeader, Tags } from "./shared";

function CategoryIcon({ name }: { readonly name: string }): ReactElement {
  switch (name) {
    case "code": {
      return <Code2 />;
    }
    case "brain": {
      return <BrainCircuit />;
    }
    case "server": {
      return <Server />;
    }
    case "layout": {
      return <LayoutTemplate />;
    }
    case "cpu": {
      return <Cpu />;
    }
    case "workflow": {
      return <Workflow />;
    }
    case "trophy": {
      return <Trophy />;
    }
    case "mic": {
      return <Mic />;
    }
    case "book": {
      return <BookOpen />;
    }
    default: {
      return <Wrench />;
    }
  }
}

export function About(): ReactElement {
  return (
    <section id="about" className="section" aria-label="About Akshay">
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.about} />
        <div className="about-grid">
          <div className="about-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-note">
              <Code2 size={17} />
              Practical thinking. Meaningful software.
            </div>
          </div>
          <aside className="profile-card" aria-label="Profile at a glance">
            <div className="profile-top">
              <span className="small-monogram">
                <img className="profile-thumbnail" src={profile.profileImageUrl} alt="" />
              </span>
              <div>
                <h3>{profile.name}</h3>
                <p>Python · AI · Computer Science</p>
              </div>
            </div>
            <dl>
              <div className="profile-detail">
                <GraduationCap />
                <div>
                  <dt>EDUCATION</dt>
                  <dd>Computer Science Engineering · 2026</dd>
                </div>
              </div>
              <div className="profile-detail">
                <MapPin />
                <div>
                  <dt>BASED IN</dt>
                  <dd>{profile.location}</dd>
                </div>
              </div>
              <div className="profile-detail">
                <BriefcaseBusiness />
                <div>
                  <dt>HANDS-ON EXPERIENCE</dt>
                  <dd>Python Development & AI Internships</dd>
                </div>
              </div>
              <div className="profile-detail">
                <BrainCircuit />
                <div>
                  <dt>DRIVEN BY</dt>
                  <dd>Intelligent, real-world solutions</dd>
                </div>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Skills(): ReactElement {
  return (
    <section id="skills" className="section section-alternate" aria-label="Technical skills">
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.skills} />
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-heading">
                <CategoryIcon name={group.icon} />
                <h3>{group.title}</h3>
              </div>
              <Tags items={group.skills} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience(): ReactElement {
  return (
    <section id="experience" className="section" aria-label="Internship experience">
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.experience} />
        <div className="timeline">
          {experiences.map((experience) => (
            <article className="experience-item" key={experience.organization}>
              <span className="timeline-dot" />
              <div>
                <p className="experience-date">{experience.duration}</p>
                <h3>{experience.role}</h3>
                <p className="experience-org">{experience.organization}</p>
                <Tags items={experience.tags} />
              </div>
              <ul className="bullet-list">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications(): ReactElement {
  return (
    <section
      id="certifications"
      className="section"
      aria-label="Certifications and professional learning"
    >
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.certifications} />
        <div className="credential-grid">
          {credentials
            .filter((credential) => credential.verified)
            .map((credential, index) => (
              <article className="credential-card" key={credential.title}>
                <div className="credential-icon">
                  <Award size={24} />
                  <span>0{index + 1} / LEARNING</span>
                </div>
                <h3>{credential.title}</h3>
                <div className="credential-info">
                  {credential.issuer !== null && <p>{credential.issuer}</p>}
                  <p>{credential.date}</p>
                  {credential.location !== null && <p>{credential.location}</p>}
                </div>
                <Tags items={credential.skills} />
                {credential.url !== null && (
                  <Button className="certificate-link" variant="link" asChild>
                    <a href={credential.url} target="_blank" rel="noopener noreferrer">
                      View Certificate <ArrowUpRight />
                    </a>
                  </Button>
                )}
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

export function Education(): ReactElement {
  return (
    <section id="education" className="section section-alternate" aria-label="Education">
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.education} />
        <div className="education-list">
          {education.map((item) => (
            <article className="education-row" key={item.title}>
              <div className="education-year">
                <GraduationCap size={18} />
                {item.year}
              </div>
              <div>
                <h3>{item.title}</h3>
                <p className="education-subject">{item.subject}</p>
                <p className="education-school">
                  {item.institution}
                  {item.university !== null && (
                    <>
                      <br />
                      {item.university}
                    </>
                  )}
                </p>
              </div>
              {item.percentage !== null && (
                <p className="education-score">
                  {item.percentage}
                  <span>PERCENTAGE</span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements(): ReactElement {
  return (
    <section id="achievements" className="section" aria-label="Leadership and achievements">
      <div className="container-main reveal">
        <SectionHeader {...sectionCopy.achievements} />
        <div className="achievement-grid">
          {achievements.map((item) => (
            <article className="achievement" key={item.title}>
              <CategoryIcon name={item.icon} />
              <h3>{item.title}</h3>
              <div className="achievement-subtitle">{item.subtitle}</div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="interests-row">
          <span>BEYOND THE SCREEN</span>
          <Tags items={interests} />
        </div>
      </div>
    </section>
  );
}

export function Exploring(): ReactElement {
  return (
    <section className="exploring-section" aria-label="Currently exploring">
      <div className="container-main exploring-grid reveal">
        <div>
          <p className="eyebrow">
            <Sparkles className="inline mr-2" size={12} />
            {sectionCopy.exploring.eyebrow}
          </p>
          <h2 className="section-heading">{sectionCopy.exploring.title}</h2>
          <p className="section-description">{sectionCopy.exploring.description}</p>
        </div>
        <Tags items={exploring} />
      </div>
    </section>
  );
}

export function Contact(): ReactElement {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied to clipboard.");
    } catch {
      setCopyStatus(`Please copy the address: ${profile.email}`);
    }
  }
  return (
    <section id="contact" className="section" aria-label="Contact Akshay">
      <div className="container-main contact-grid reveal">
        <div>
          <p className="eyebrow">{sectionCopy.contact.eyebrow}</p>
          <h2 className="section-heading">{sectionCopy.contact.title}</h2>
          <p className="contact-copy">{profile.contact}</p>
          <Button variant="portfolio" asChild>
            <a href={`mailto:${profile.email}`}>
              <Mail />
              Email Me <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div>
          <p className="eyebrow">SAY HELLO</p>
          <div className="contact-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                void copyEmail();
              }}
              aria-label="Copy email address"
              title="Copy email address"
            >
              {copyStatus === "Email copied to clipboard." ? (
                <Check size={17} />
              ) : (
                <Copy size={17} />
              )}
            </Button>
          </div>
          <div className="contact-links">
            <a
              className="contact-link"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <LinkedInIcon size={15} />
                LinkedIn
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              className="contact-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <GitHubIcon size={15} />
                GitHub
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a className="contact-link" href={`tel:${profile.phoneHref}`}>
              <span>
                <Phone size={15} />
                {profile.phone}
              </span>
              <ArrowUpRight size={15} />
            </a>
            <div className="contact-link">
              <span>
                <MapPin size={15} />
                {profile.location}
              </span>
            </div>
          </div>
          <p className="copy-feedback" role="status">
            {copyStatus}
          </p>
        </div>
      </div>
    </section>
  );
}
