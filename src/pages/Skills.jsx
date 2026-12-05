import React from "react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    items: [
      ["Python", "Programming and command-line projects"],
      ["Java", "Academic Java and JavaFX development"],
      ["JavaScript", "Frontend interaction and application logic"],
      ["Object-Oriented Programming", "Classes and application structure"]
    ]
  },
  {
    number: "02",
    title: "Frontend Development",
    items: [
      ["HTML", "Semantic page structure"],
      ["CSS", "Responsive layouts and interface design"],
      ["JavaScript", "Interactive browser experiences"],
      ["React", "Component-based frontend development"]
    ]
  },
  {
    number: "03",
    title: "Backend Development",
    items: [
      ["Node.js", "Server-side JavaScript"],
      ["Express.js", "Backend routes and APIs"],
      ["REST APIs", "HTTP request and response design"],
      ["FastAPI", "Python backend services"],
      ["SQLAlchemy", "Database models and operations"]
    ]
  },
  {
    number: "04",
    title: "Databases",
    items: [
      ["PostgreSQL", "Relational database for deployed applications"],
      ["SQL", "Queries and structured data"],
      ["SQLite", "Local and desktop application data"]
    ]
  },
  {
    number: "05",
    title: "Development Tools",
    items: [
      ["Git", "Version control and project history"],
      ["GitHub", "Repository and collaboration workflow"],
      ["VS Code", "Primary development environment"],
      ["Vite", "Frontend build and development tooling"]
    ]
  },
  {
    number: "06",
    title: "Design Tools",
    items: [
      ["Figma", "Interface exploration and prototyping"],
      ["UI/UX design", "Layout, hierarchy and usability"]
    ]
  },
  {
    number: "07",
    title: "Academic & Scientific Tools",
    items: [
      ["LaTeX", "Technical and academic documents"],
      ["Overleaf", "Collaborative academic writing"],
      ["Mathematics", "Calculus and mathematical modeling"],
      ["Physics", "Physical systems and scientific reasoning"],
      ["Scientific computing", "Developing skill"]
    ]
  },
  {
    number: "08",
    title: "Cybersecurity — Learning",
    items: [
      ["Cybersecurity fundamentals", "Core concepts and security thinking"],
      ["Web security concepts", "Currently studying"],
      ["Network security concepts", "Currently studying"],
      ["Ethical hacking principles", "Learning through fundamentals and responsible practice"]
    ]
  }
];

export default function Skills() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container narrow">
          <p className="section-kicker">04 / Skills</p>
          <h1>Tools are useful. Understanding is more important.</h1>
          <p>
            A developing technical toolkit grounded in full-stack development,
            academic study, interface design, and continuous learning.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container skills-directory">
          {skillGroups.map((group) => (
            <article className="skills-directory-group" key={group.title}>
              <div className="skills-directory-heading">
                <span>{group.number}</span>
                <h2>{group.title}</h2>
              </div>
              <div className="skills-directory-list">
                {group.items.map(([name, detail]) => (
                  <div className="skill-row" key={name}>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section soft">
        <div className="container split-section">
          <div>
            <p className="section-kicker">How I work</p>
            <h2>Build deliberately. Learn through evidence.</h2>
          </div>
          <p>
            I use AI-assisted development and available tools as accelerators,
            but I direct the requirements, structure, testing, debugging, and
            final decisions. The goal is to understand the system and improve
            the way it works, not simply generate code.
          </p>
        </div>
      </section>
    </div>
  );
}
