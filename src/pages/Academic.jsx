import React from "react";
import PageTitle from "../components/PageTitle";

const foundation = [
  {
    number: "01",
    title: "Mathematics",
    tag: "QUANTITATIVE FOUNDATION",
    text: "Calculus, linear algebra, and mathematical reasoning provide tools for modeling systems and approaching quantitative problems."
  },
  {
    number: "02",
    title: "Physics",
    tag: "PHYSICAL UNDERSTANDING",
    text: "Physics gives me a way to understand physical systems and connect mathematical models to real phenomena."
  },
  {
    number: "03",
    title: "Modern Physics",
    tag: "PERSONAL INTEREST",
    text: "I have a particular interest in modern physics and want to explore deeper concepts connected to space and the universe."
  },
  {
    number: "04",
    title: "Engineering",
    tag: "PRACTICAL THINKING",
    text: "Introduction to Engineering has helped me think about identifying practical problems and developing structured solutions."
  },
  {
    number: "05",
    title: "Scientific Thinking",
    tag: "PROBLEM SOLVING",
    text: "I want to approach problems through observation, assumptions, models, evidence, testing, and revision."
  },
  {
    number: "06",
    title: "Communication",
    tag: "TECHNICAL COMMUNICATION",
    text: "English and presentation skills matter because technical knowledge becomes more useful when it can be communicated clearly."
  }
];

const projects = [
  {
    type: "Academic Engineering Project",
    title: "Addis Ababa Traffic Light Optimization",
    description:
      "A group academic project exploring the optimal placement and operation of traffic lights on Addis Ababa's new corridor roads.",
    learning:
      "How mathematical concepts can be connected to real engineering and transportation problems."
  },
  {
    type: "Academic Engineering Project",
    title: "SIT Tablet Battery Life Optimization",
    description:
      "A group project exploring mathematical approaches to tablet battery-life optimization.",
    learning:
      "Applying mathematical reasoning to technology-related problems."
  },
  {
    type: "Physics Academic Project",
    title: "Engine Analysis & Carnot Engine Comparison",
    description:
      "A group physics project studying engine principles and comparing practical engine behavior with the Carnot engine model.",
    learning:
      "Thermodynamic reasoning, comparison of theoretical and practical systems, and scientific communication."
  },
  {
    type: "Introduction to Engineering Project",
    title: "Food Waste Management",
    description:
      "A group engineering project focused on practical approaches to reducing and managing food waste.",
    learning:
      "Problem identification, engineering thinking, teamwork, and connecting classroom learning with community problems."
  }
];

export default function Academic() {
  return (
    <>
      <PageTitle
        eyebrow="ACADEMIC"
        title="Science is the foundation of my direction."
        description="My university education gives me the scientific and mathematical foundation that I want to combine with software development."
      />

      <section className="section academic-overview">
        <div className="container academic-overview-grid">
          <div className="academic-story">
            <span className="section-label">SHAGGAR INSTITUTE OF TECHNOLOGY</span>

            <h2>Second-Year BSc · Space Science</h2>

            <p className="lead-text">
              I am in my second year of the BSc Space Science programme at
              Shaggar Institute of Technology. I completed my first year with
              a cumulative GPA of 3.93/4.00.
            </p>

            <p>
              My first-year studies built a broad foundation across
              mathematics, physics, chemistry, English, philosophy, and
              engineering. Mathematics and physics are particularly important
              to my long-term direction because Space Science requires
              quantitative reasoning and scientific understanding.
            </p>

            <p>
              I value academic performance, but my goal is not only to collect
              grades. I want to understand the ideas well enough to use them
              when I face unfamiliar problems.
            </p>
          </div>

          <div className="academic-score-card">
            <span className="section-label">ACADEMIC SNAPSHOT</span>

            <div className="academic-score">3.93</div>

            <div className="academic-score-divider"></div>

            <strong>/ 4.00</strong>

            <p>First-year cumulative GPA</p>

            <span className="academic-status">
              Second-Year Student
            </span>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">ACADEMIC FOUNDATION</span>
            <h2>What I am building my foundation on.</h2>
          </div>

          <div className="academic-foundation-grid">
            {foundation.map((item) => (
              <article className="academic-foundation-card" key={item.number}>
                <div className="card-topline">
                  <span>{item.number}</span>
                  <small>{item.tag}</small>
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">ACADEMIC PROJECTS</span>
            <h2>Applying classroom knowledge.</h2>
            <p>
              These projects helped me connect classroom concepts with
              practical problems rather than treating academic subjects as
              isolated topics.
            </p>
          </div>

          <div className="academic-project-grid">
            {projects.map((project, index) => (
              <article className="academic-project-card" key={project.title}>
                <div className="project-card-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <span className="project-type">{project.type}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="learning-box">
                  <span>WHAT I LEARNED</span>
                  <p>{project.learning}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container academic-principle">
          <span className="section-label">MY APPROACH TO EDUCATION</span>

          <h2>
            I want to move from knowing concepts to being able to use them.
          </h2>

          <div className="academic-principle-points">
            <div>
              <span>01</span>
              <strong>Understand</strong>
              <span>Learn the underlying idea.</span>
            </div>

            <div>
              <span>02</span>
              <strong>Connect</strong>
              <span>Relate it to other disciplines.</span>
            </div>

            <div>
              <span>03</span>
              <strong>Apply</strong>
              <span>Use it on a real problem.</span>
            </div>

            <div>
              <span>04</span>
              <strong>Improve</strong>
              <span>Learn from the result.</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
