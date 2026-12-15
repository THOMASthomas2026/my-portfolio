import React, { useEffect, useMemo, useState } from "react";
import { projects } from "../data/site";
import projectDetails from "../data/projectDetails";

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web & Full-Stack" },
  { id: "academic", label: "Academic & Engineering" },
  { id: "python", label: "Python CLI" }
];

function matchesFilter(project, filterId) {
  if (filterId === "all") return true;
  if (filterId === "visual") return Boolean(project.screenshots?.length);
  const type = project.type.toLowerCase();
  if (filterId === "python") return type.includes("python");
  if (filterId === "academic") {
    return ["academic", "physics", "engineering", "space mission"].some((term) =>
      type.includes(term)
    );
  }
  if (filterId === "web") {
    return ["web", "portfolio", "teaching", "school", "full-stack", "personal project"].some(
      (term) => type.includes(term)
    );
  }
  return true;
}

function getFeaturedShot(project) {
  return project.screenshots?.[0];
}

function getPreviewLabel(project) {
  const type = project.type.toLowerCase();
  if (type.includes("python")) return "CLI / PROGRAMMING";
  if (type.includes("physics")) return "PHYSICS / THERMODYNAMICS";
  if (type.includes("engineering")) return "ENGINEERING / SYSTEMS";
  if (type.includes("space")) return "SPACE SCIENCE / SIMULATION";
  if (type.includes("school") || type.includes("teaching")) return "EDUCATION / PLATFORM";
  return "DIGITAL PRODUCT / BUILD";
}

function ProjectLinks({ project }) {
  const links = [
    { href: project.title === "LearnHub" ? undefined : project.demo, label: "Open app", primary: true, internal: true },
    { href: project.live || project.publicUrl, label: "Live site", primary: true },
    { href: project.github, label: "GitHub" },
    { href: project.adminUrl, label: "Admin" },
    { href: project.hubUrl, label: "Teaching Hub" }
  ].filter((link) => link.href);

  return (
    <div className="project-actions">
      {links.map((link) => (
        <a
          key={`${link.label}-${link.href}`}
          className={`button small ${link.primary ? "primary" : "secondary"}`}
          href={link.href}
          target={link.internal ? undefined : "_blank"}
          rel={link.internal ? undefined : "noreferrer"}
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function ProjectDetails({ project, onClose }) {
  const sections = projectDetails[project.title] || [];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="project-details-backdrop" role="presentation" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <article className="project-details-dialog" role="dialog" aria-modal="true" aria-label={`${project.title} details`}>
        <header className="project-details-dialog-header">
          <div><span className="project-details-eyebrow">PROJECT STORY</span><h2>{project.title}</h2><p>{project.type}{project.status ? ` · ${project.status}` : ""}</p></div>
          <button type="button" onClick={onClose} aria-label="Close project details">×</button>
        </header>
        <div className="project-details-dialog-body">
          {sections.map((section) => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              {section.blocks.map((block, index) => block.startsWith("- ") ? (
                <ul key={`${section.heading}-${index}`}><li>{block.slice(2)}</li></ul>
              ) : <p key={`${section.heading}-${index}`}>{block}</p>)}
            </section>
          ))}
          {!sections.length && <p>Project story details are being prepared from the verified project information.</p>}
        </div>
      </article>
    </div>
  );
}

function ProjectPreview({ shot, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="project-preview-backdrop" role="presentation" onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div className="project-preview-dialog" role="dialog" aria-modal="true" aria-label="Project screenshot preview">
        <div className="project-preview-header">
          <span>FEATURED PROJECT PREVIEW</span>
          <button type="button" onClick={onClose} aria-label="Close screenshot preview">×</button>
        </div>
        <img src={shot.src} alt={shot.alt} />
        <p>{shot.caption}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onPreview, onDetails }) {
  const shot = getFeaturedShot(project);
  const isVisual = Boolean(shot);

  return (
    <article className={`project-card ${isVisual ? "has-screenshot" : "is-fallback"}`}>
      <div
        role="button"
        tabIndex={shot ? 0 : -1}
        className="project-visual project-visual-trigger"
        aria-label={`Open ${project.title} screenshot preview`}
        onClick={() => shot && onPreview(shot)}
        onKeyDown={(event) => {
          if (shot && (event.key === "Enter" || event.key === " ")) onPreview(shot);
        }}
      >
        {shot ? (
          <>
            <img
              className="project-visual-img"
              src={shot.src}
              alt={shot.alt}
              width="1440"
              height="900"
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
            />
            <div className="project-visual-scrim" aria-hidden="true" />
            <div className="project-visual-topline">
              <span className="project-index-pill">{String(index + 1).padStart(2, "0")}</span>
              <span className="project-preview-status">FEATURED PREVIEW</span>
            </div>
            <p className="project-visual-caption">{shot.caption}</p>
          </>
        ) : (
          <>
            <div className="project-fallback-pattern" aria-hidden="true" />
            <div className="project-fallback-orbit" aria-hidden="true" />
            <div className="project-visual-topline">
              <span className="project-index-pill">{String(index + 1).padStart(2, "0")}</span>
              <span className="project-preview-status">DESIGN STUDY</span>
            </div>
            <div className="project-fallback-copy">
              <span>{getPreviewLabel(project)}</span>
              <strong>{project.title}</strong>
              <small>Project concept &amp; technical focus</small>
            </div>
          </>
        )}
      </div>

      <div className="project-head">
        <div className="project-head-top">
          <span className="project-type">{project.type}</span>
          {project.status && <span className="project-status-inline">{project.status}</span>}
        </div>
        <h2>{project.title}</h2>
        {project.for && (
          <div className="project-context">
            <span>Built for</span>
            <strong>{project.for}</strong>
          </div>
        )}
        <p>{project.description}</p>
      </div>

      <div className="project-details">
        <div className="project-tech-wrap">
          <h3>Technologies / Concepts</h3>
          <div className="tag-list">
            {(project.technologies || []).map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </div>
      </div>

      <ProjectLinks project={project} />
      <button className="project-details-button" type="button" onClick={() => onDetails(project)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></svg> Details</button>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [previewShot, setPreviewShot] = useState(null);
  const [detailsProject, setDetailsProject] = useState(null);
  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((filter) => [
      filter.id,
      projects.filter((project) => matchesFilter(project, filter.id)).length
    ])),
    []
  );

  return (
    <div className="page projects-page">
      <section className="page-hero projects-hero">
        <div className="container narrow">
          <span className="eyebrow">SELECTED WORK / 2023—2026</span>
          <h1>Learning becomes meaningful when I build something with it.</h1>
          <p>
            A collection of interfaces, systems, engineering studies, and learning tools—each
            shaped by a real question, a practical constraint, or a person to serve.
          </p>
        </div>
      </section>

      <section className="page-section projects-section">
        <div className="container">
          <div className="projects-toolbar">
            <div>
              <span className="projects-toolbar-kicker">PROJECT INDEX</span>
              <p>{filteredProjects.length} selected projects across software, education, space science, and engineering</p>
            </div>
            <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by category">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  className={`projects-filter-btn ${activeFilter === filter.id ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <span>{filter.label}</span>
                  <span className="projects-filter-count">{counts[filter.id]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="project-list">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={projects.indexOf(project)}
                onPreview={setPreviewShot}
                onDetails={setDetailsProject}
              />
            ))}
          </div>
        </div>
      </section>
      {previewShot && <ProjectPreview shot={previewShot} onClose={() => setPreviewShot(null)} />}
      {detailsProject && <ProjectDetails project={detailsProject} onClose={() => setDetailsProject(null)} />}
    </div>
  );
}
