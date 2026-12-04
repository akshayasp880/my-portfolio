import { useState } from "react";
import type { ReactElement } from "react";
import { ArrowUpRight, Check, Circle, ExternalLink, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, sectionCopy } from "@/data/portfolio";
import type { Project } from "@/data/portfolio";
import { GitHubIcon } from "./social-icons";
import { ProjectVisual } from "./project-visual";
import { SectionHeader, Tags } from "./shared";

type ProjectFilter = "All projects" | "Built & tested" | "In Progress";
const filters: ReadonlyArray<ProjectFilter> = ["All projects", "Built & tested", "In Progress"];

function ProjectStatus({ status }: { readonly status: Project["status"] }): ReactElement {
  return (
    <span className={status === "In Progress" ? "project-status in-progress" : "project-status"}>
      {status === "In Progress" ? <Circle size={7} /> : <Check size={10} />}
      {status}
    </span>
  );
}

export function Projects(): ReactElement {
  const [filter, setFilter] = useState<ProjectFilter>("All projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const shown = projects.filter(
    (project) => filter === "All projects" || project.status === filter,
  );
  return (
    <section id="projects" className="section section-alternate" aria-label="Featured projects">
      <div className="container-main">
        <div className="section-header project-header-row reveal">
          <SectionHeader {...sectionCopy.projects} />
          <div className="project-filter" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <Button
                key={item}
                variant="filter"
                aria-pressed={filter === item}
                onClick={() => {
                  setFilter(item);
                }}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {shown.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.id === "multimodal" ? "project-featured" : ""} ${project.id === "climate" ? "project-last" : ""}`}
            >
              <ProjectVisual id={project.id} />
              <div className="project-body">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <ProjectStatus status={project.status} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.technologies.length > 0 && <Tags items={project.technologies} />}
                <div className="project-footer">
                  <Button
                    variant="project"
                    onClick={() => {
                      setSelected(project);
                    }}
                    aria-label={`View details: ${project.title}`}
                  >
                    View Project Details <ArrowUpRight size={15} />
                  </Button>
                  <span className="project-number">PROJECT / {project.number}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Dialog
          open={selected !== null}
          onOpenChange={(open) => {
            if (!open) {
              setSelected(null);
            }
          }}
        >
          {selected !== null && (
            <DialogContent className="project-dialog">
              <div className="project-meta">
                <span>{selected.category}</span>
                <ProjectStatus status={selected.status} />
              </div>
              <DialogTitle>{selected.title}</DialogTitle>
              <DialogDescription>{selected.description}</DialogDescription>
              <h3>The problem</h3>
              <p>{selected.problem}</p>
              <h3>
                {selected.status === "In Progress"
                  ? "Planned & explored capabilities"
                  : "Key features"}
              </h3>
              <ul className="bullet-list">
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {selected.technologies.length > 0 && (
                <>
                  <h3>
                    {selected.status === "In Progress"
                      ? "Technologies explored"
                      : "Technology stack"}
                  </h3>
                  <Tags items={selected.technologies} />
                </>
              )}
              {selected.results.length > 0 && (
                <div className="dialog-results">
                  {selected.results.map((result) => (
                    <p key={result}>
                      <Check size={15} />
                      {result}
                    </p>
                  ))}
                </div>
              )}
              <div className="dialog-link-row">
                {selected.github === null ? (
                  <span className="dialog-link-note">
                    <LockKeyhole size={13} />
                    Repository link not yet shared
                  </span>
                ) : (
                  <Button variant="outline" asChild>
                    <a href={selected.github} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon />
                      Source code
                    </a>
                  </Button>
                )}
                {selected.demo === null ? (
                  <span className="dialog-link-note">
                    <ExternalLink size={13} />
                    Live demo not available
                  </span>
                ) : (
                  <Button variant="outline" asChild>
                    <a href={selected.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink />
                      Live demo
                    </a>
                  </Button>
                )}
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
}
