import React from "react";
import { site } from "../data/site";

const skillGroups = [
  { title: "Frontend Development", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend Development", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", items: ["PostgreSQL", "SQL"] },
  { title: "UI/UX Design", items: ["Figma", "Interface design", "Prototyping"] },
  { title: "Cybersecurity", items: ["Security fundamentals", "Ethical hacking — learning"] },
  { title: "Development Tools", items: ["Git", "GitHub", "Visual Studio Code"] }
];

const projects = [
  {
    number: "01",
    title: "English Arena",
    status: "Working application",
    description: "A web-based English learning and quiz platform designed to help Grade 12 students practice English through interactive learning.",
    technologies: ["Web application"],
    live: null,
    github: null
  },
  {
    number: "02",
    title: "EquipmentCare",
    status: "Academic project",
    description: "An equipment maintenance and repair management system developed as a Java-based academic project.",
    technologies: ["Java", "JavaFX", "Maven", "SQLite"],
    live: null,
    github: null
  },
  {
    number: "03",
    title: "Aksum Orbit / LunarBase",
    status: "Prototype",
    description: "A space exploration and lunar mission simulation project focused on mission planning, visualization, and research-based data.",
    technologies: ["Mission planning", "Data visualization"],
    live: null,
    github: null
  },
  {
    number: "04",
    title: "LearnHub",
    status: "Under development",
    description: "A full-stack learning and development project exploring structured learning experiences and application architecture.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    live: null,
    github: null
  }
];

export default function Home({ navigate }) {
  return (
    <>
      <section className="hero-section" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow"><span></span> Full-Stack Developer</p>
            <h1>Thomas Tadege<br />Eshibel</h1>
            <p className="hero-lead">
              Building practical digital experiences through technology,
              engineering, and creative problem-solving.
            </p>
            <p className="hero-copy">
              I am a <strong>Space Science student</strong> and Full-Stack
              Developer exploring the intersection of software engineering,
              cybersecurity, and interface design.
            </p>
            <div className="hero-actions">
              <button className="button-primary" onClick={() => navigate("#projects")}>
                View Projects <span aria-hidden="true">↗</span>
              </button>
              <button className="button-secondary" onClick={() => navigate("#contact")}>
                Contact Me
              </button>
            </div>
            <div className="hero-links">
              <a href={site.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            </div>
          </div>

          <div className="hero-portrait" aria-label="Portrait of Thomas Tadege Eshibel">
            <div className="portrait-frame">
              <img src="/images/thomas-profile.jpg" alt="Thomas Tadege Eshibel" />
            </div>
            <div className="portrait-index"><span>01</span><span>PROFILE</span></div>
            <div className="portrait-caption">
              <span>Based in</span>
              <strong>Addis Ababa, Ethiopia</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">01 / About</p>
              <h2>Understanding systems.<br />Building useful solutions.</h2>
            </div>
            <p className="heading-note">A developer’s practice grounded in academic curiosity.</p>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I am a Full-Stack Developer and second-year BSc Space Science
                student at Shaggar Institute of Technology.
              </p>
              <p>
                I am interested in building practical software, understanding
                the logic behind systems, and solving technical problems.
                My work combines careful engineering with a curiosity about
                science and how complex ideas can become useful tools.
              </p>
            </div>
            <div className="about-aside">
              <div><span>Current study</span><strong>Space Science</strong></div>
              <div><span>Institution</span><strong>SIT, Addis Ababa</strong></div>
              <div><span>Focus</span><strong>Full-Stack Development</strong></div>
            </div>
          </div>

          <div className="interest-line">
            <span>Currently exploring</span>
            <div><b>Cybersecurity</b><b>Ethical hacking</b><b>UI/UX design</b><b>Figma</b></div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">02 / Skills</p>
              <h2>Technical toolkit</h2>
            </div>
            <p className="heading-note">Tools I use while building and learning.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <div className="skill-meta"><span>{String(index + 1).padStart(2, "0")}</span><span>STACK</span></div>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">03 / Selected work</p>
              <h2>Projects</h2>
            </div>
            <button className="text-button" onClick={() => navigate("/projects")}>View project archive <span>↗</span></button>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-item" key={project.title}>
                <div className="project-preview">
                  <span className="project-number">{project.number}</span>
                  <div className="preview-mark">
                    <span>PROJECT</span>
                    <strong>{project.title}</strong>
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-status"><span>{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  {(project.live || project.github) ? (
                    <div className="project-links">
                      {project.live && <a href={project.live}>Live <span>↗</span></a>}
                      {project.github && <a href={project.github}>GitHub <span>↗</span></a>}
                    </div>
                  ) : <span className="project-placeholder">Links pending</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section learning-section" id="learning">
        <div className="container learning-grid">
          <div className="learning-heading">
            <p className="section-kicker">04 / Learning</p>
            <h2>Curious by direction.<br />Practical by practice.</h2>
          </div>
          <div className="learning-list">
            <article>
              <span>01</span>
              <div><h3>Cybersecurity</h3><p>Building a foundation in security fundamentals, network concepts, web security, and secure application development.</p></div>
              <em>Currently learning</em>
            </article>
            <article>
              <span>02</span>
              <div><h3>Ethical hacking</h3><p>Studying ethical hacking principles and responsible security testing without claiming professional experience.</p></div>
              <em>Currently learning</em>
            </article>
            <article>
              <span>03</span>
              <div><h3>UI/UX & Figma</h3><p>Developing stronger interface design and prototyping skills to turn ideas into clear, usable experiences.</p></div>
              <em>In progress</em>
            </article>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <div>
            <p className="section-kicker">05 / Contact</p>
            <h2>Let’s build<br />something useful.</h2>
          </div>
          <div className="contact-panel">
            <p>For project discussions, collaboration, academic opportunities, or a conversation about technology and science.</p>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email} <span>↗</span></a>
            <div className="contact-social">
              <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
