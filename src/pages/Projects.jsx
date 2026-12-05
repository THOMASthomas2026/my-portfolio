import React, { useState } from "react";
import { projects } from "../data/site";

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="project-card">
      <div className="project-visual" aria-hidden="true">
        <div className="project-visual-grid"></div>
        <div className="project-visual-orbit"></div>
        <div className="project-visual-copy">
          <span>{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
          <strong>{project.title}</strong>
        </div>
      </div>
      <div className="project-head">
        <span className="project-type">{project.type}</span>
        {project.status && <div className="project-context"><span>Status</span><strong>{project.status}</strong></div>}
        {project.for && <div className="project-context"><span>For</span><strong>{project.for}</strong></div>}
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>

      <div className="project-details">
        <div>
          <h3>Problem</h3>
          <p>{project.problem}</p>
        </div>

        <div>
          <h3>Approach</h3>
          <p>{project.approach}</p>
        </div>

        {project.technologies && (
          <div>
            <h3>Technologies / Concepts</h3>
            <div className="tag-list">
              {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        )}

        {project.details && open && (
          <div>
            <h3>System Details</h3>
            <ul className="detail-list">
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
        )}

        <div>
          <h3>What I learned</h3>
          <p>{project.learned}</p>
        </div>
      </div>

      <div className="project-actions">
        {(project.live || project.publicUrl) && (
          <a
            className="button primary small"
            href={project.live || project.publicUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open project
          </a>
        )}

        {project.github && (
          <a
            className="button secondary small"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub repository
          </a>
        )}

        {project.adminUrl && (
          <a className="button secondary small" href={project.adminUrl} target="_blank" rel="noreferrer">
            Admin platform
          </a>
        )}

        {project.hubUrl && (
          <a className="button secondary small" href={project.hubUrl} target="_blank" rel="noreferrer">
            Teaching hub
          </a>
        )}

        {project.details && (
          <button className="button ghost small" onClick={() => setOpen(!open)}>
            {open ? "Hide details" : "More details"}
          </button>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">PROJECTS</span>
          <h1>Learning becomes meaningful when I build something with it.</h1>
          <p>
            My projects range from small Python programs and academic engineering
            work to professional websites and a complete school management system.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container project-list">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </section>
    </div>
  );
}
