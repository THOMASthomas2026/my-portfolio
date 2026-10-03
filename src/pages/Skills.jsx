import React from "react";

const skills = [
  {
    name: "Python",
    level: "Foundation",
    text: "Used for programming fundamentals, problem solving, command-line projects, input processing, conditions, loops, functions, and error handling."
  },
  {
    name: "Object-Oriented Programming",
    level: "Programming Concepts",
    text: "Helps me structure programs around reusable objects, responsibilities, and relationships."
  },
  {
    name: "HTML",
    level: "Frontend",
    text: "Used to structure web pages and organize content into meaningful user-facing interfaces."
  },
  {
    name: "CSS",
    level: "Frontend",
    text: "Used for layout, responsive design, visual hierarchy, spacing, typography, and user interface presentation."
  },
  {
    name: "JavaScript",
    level: "Frontend",
    text: "Used to create interactive behavior and connect frontend interfaces with application logic and APIs."
  },
  {
    name: "FastAPI",
    level: "Backend",
    text: "Used to build backend services and REST APIs that connect frontend applications with databases and business logic."
  },
  {
    name: "REST API",
    level: "Web Architecture",
    text: "I understand how applications expose endpoints through HTTP requests and responses to exchange data."
  },
  {
    name: "HTTP",
    level: "Web Fundamentals",
    text: "Understanding requests, responses, methods, status codes, and communication between clients and servers."
  },
  {
    name: "SQL",
    level: "Database",
    text: "Used to work with structured data, queries, records, relationships, and persistent application information."
  },
  {
    name: "SQLAlchemy",
    level: "Backend / Database",
    text: "Used as the database layer in backend development to work with application models and database operations."
  },
  {
    name: "PostgreSQL",
    level: "Database",
    text: "Used for the deployed FUTURE_ACADEMY database and for understanding production-oriented relational data storage."
  },
  {
    name: "SQLite",
    level: "Database",
    text: "Used for development and local/offline versions where a lightweight database is useful."
  },
  {
    name: "Git & GitHub",
    level: "Development Workflow",
    text: "Used to preserve project history, manage changes, maintain backups, and organize development work."
  },
  {
    name: "System Design",
    level: "Developing Skill",
    text: "I am learning to think about requirements, users, roles, workflows, data relationships, architecture, reliability, and recovery."
  },
  {
    name: "Testing & Debugging",
    level: "Developing Skill",
    text: "I test features, identify errors, isolate problems, fix them, and verify that changes do not break completed functionality."
  }
];

export default function Skills() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">TECHNICAL SKILLS</span>
          <h1>Tools are useful. Understanding is more important.</h1>
          <p>
            These are the technologies and concepts I have worked with while
            moving from programming fundamentals toward full-stack development.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container skill-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <div className="skill-top">
                <h2>{skill.name}</h2>
                <span>{skill.level}</span>
              </div>
              <p>{skill.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section soft">
        <div className="container split-section">
          <div>
            <span className="eyebrow">HOW I WORK</span>
            <h2>AI is an accelerator, not a replacement for understanding.</h2>
          </div>
          <p>
            I use AI-assisted development to move faster, especially when creating
            interfaces or exploring implementation options. However, I direct the
            requirements, architecture, testing, debugging, review, and final
            decisions. I want to understand what the system does and why it works.
          </p>
        </div>
      </section>
    </div>
  );
}
