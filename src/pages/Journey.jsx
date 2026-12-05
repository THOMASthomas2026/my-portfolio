import React from "react";

const stages = [
  ["01", "Programming fundamentals", "I started by learning how programs work: variables, input, conditions, loops, functions, errors, and basic problem decomposition."],
  ["02", "Python", "Python became my foundation for turning logic into working programs. I built small projects such as a Quiz App, Expense Tracker, and Calculator."],
  ["03", "Java", "Java introduced me to structured object-oriented development through academic desktop applications and team projects, including JavaFX, Maven, and SQLite."],
  ["04", "Object-Oriented Programming", "OOP helped me think about programs as organized systems with reusable structures rather than only collections of instructions."],
  ["05", "SQL & Databases", "I learned how applications store, retrieve, organize, and connect information. This became important when my projects started managing real records."],
  ["06", "HTTP & APIs", "I learned how applications communicate. Understanding requests, responses, endpoints, and APIs helped me move from isolated interfaces toward connected applications."],
  ["07", "Git & GitHub", "Version control taught me to preserve project history, manage changes, back up important work, and work more systematically."],
  ["08", "HTML, CSS & JavaScript", "I developed frontend skills for structure, styling, interaction, responsive design, and user-facing interfaces."],
  ["09", "Backend development", "I moved into FastAPI, REST APIs, SQLAlchemy, authentication, database relationships, and server-side application logic."],
  ["10", "Complete web systems", "Projects such as the teaching hub and professional websites taught me to think about users, workflows, public interfaces, administration, and data consistency."],
  ["11", "FUTURE_ACADEMY", "Building a school management system pushed me toward full-stack system thinking: requirements, architecture, roles, APIs, databases, testing, deployment, reliability, and recovery."],
  ["12", "AI-assisted development", "I use AI tools as development accelerators, but I direct the requirements, architecture, testing, debugging, review, and final decisions. The goal is understanding the system, not simply generating code."],
  ["13", "Next stage", "My next direction is to strengthen cybersecurity and continue deeper Space Science, especially where security, scientific reasoning, and technology support one another."]
];

export default function Journey() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container narrow">
          <span className="eyebrow">MY JOURNEY</span>
          <h1>From learning code to building systems.</h1>
          <p>
            My technical growth has been gradual. Each stage introduced a new
            way of thinking and prepared me for the next level.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container timeline">
          {stages.map(([number, title, text]) => (
            <article className="timeline-item" key={number}>
              <div className="timeline-number">{number}</div>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section soft">
        <div className="container narrow journey-summary-card">
          <span className="eyebrow">WHAT I LEARNED FROM THE JOURNEY</span>
          <h2>Technology is a problem-solving process.</h2>
          <p>
            The biggest change has not been the number of technologies I know.
            It has been learning to think about a complete problem: who needs
            the system, what information is involved, how the parts communicate,
            how errors are handled, how the system is tested, and how it will
            continue working after deployment.
          </p>
        </div>
      </section>
    </div>
  );
}
