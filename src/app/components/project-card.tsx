import type { PortfolioContent, Project } from "@/content/types";
import { ArrowUpRight, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  labels: PortfolioContent["work"];
  index: number;
}

export default function ProjectCard({ project, labels, index }: ProjectCardProps) {
  return (
    <article className="project-card" data-project-id={project.id}>
      <header className="project-header">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3>{project.title}</h3>
      </header>

      <div className="project-copy">
        <p className="project-summary">{project.summary}</p>
        <p className="project-outcome">{project.outcome}</p>
      </div>

      <div className="project-spec">
        <div>
          <p className="spec-label">{labels.architectureLabel}</p>
          <ol className="system-trace" aria-label={labels.architectureLabel}>
            {project.trace.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <p className="spec-label">{labels.technologyLabel}</p>
          <ul className="technology-list">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="project-links">
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Github aria-hidden="true" size={16} />
          {labels.repositoryLabel}
        </a>
        {project.productUrl ? (
          <a
            href={project.productUrl}
            target="_blank"
            rel="noreferrer"
          >
            {labels.productLabel}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ) : null}
      </footer>
    </article>
  );
}
