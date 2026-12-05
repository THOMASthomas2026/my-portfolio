import React from "react";
import PageTitle from "../components/PageTitle";

export default function About({ navigate }) {
  return (
    <>
      <PageTitle
        eyebrow="ABOUT ME"
        title="Who I am and why I build."
        description="My journey is shaped by curiosity about science, a strong interest in technology, and a desire to turn knowledge into practical solutions."
      />

      <section className="section about-intro-section">
        <div className="container about-intro-grid">
          <div className="about-story-card">
            <span className="section-label">MY BACKGROUND</span>

            <h2>
              A Space Science student who builds with technology.
            </h2>

            <div className="about-story-grid">
              <article className="about-story-block about-story-lead">
                <span>01 / Identity</span>
                <p>
                  I am Thomas Tadege Eshibel, a university student from Sergina
                  Kebele, Merhabete Woreda, North Shewa Zone, Amhara Region,
                  Ethiopia, currently studying Space Science at Shaggar
                  Institute of Technology.
                </p>
              </article>

              <article className="about-story-block">
                <span>02 / Foundation</span>
                <p>
                  Coming from a rural community has shaped my perspective,
                  strengthened my determination, and taught me the value of
                  education and continuous learning. Challenges are opportunities
                  to build resilience and deeper understanding.
                </p>
              </article>

              <article className="about-story-block">
                <span>03 / Science</span>
                <p>
                  Mathematics, physics, modern physics, and the scientific
                  questions behind space shape how I approach problems: understand
                  the principles, then find ways to apply them.
                </p>
              </article>

              <article className="about-story-block">
                <span>04 / Development</span>
                <p>
                  Alongside university, I am growing through programming,
                  object-oriented development, databases, web technologies,
                  APIs, backend systems, deployment, and complete software projects.
                </p>
              </article>

              <article className="about-story-block">
                <span>05 / Direction</span>
                <p>
                  I do not see programming as separate from science. It is a tool
                  for expressing ideas, analyzing problems, building models,
                  automating tasks, and creating useful systems.
                </p>
              </article>

              <article className="about-story-block">
                <span>06 / Purpose</span>
                <p>
                  I want to combine science and technology to solve meaningful
                  problems, contribute to progress in Ethiopia, and encourage young
                  people from rural communities to pursue knowledge and opportunity.
                </p>
              </article>
            </div>
          </div>

          <aside className="about-facts-panel">
            <div className="about-fact">
              <span className="fact-number">01</span>
              <div>
                <strong>University</strong>
                <span>Shaggar Institute of Technology</span>
              </div>
            </div>

            <div className="about-fact">
              <span className="fact-number">02</span>
              <div>
                <strong>Field</strong>
                <span>Space Science</span>
              </div>
            </div>

            <div className="about-fact">
              <span className="fact-number">03</span>
              <div>
                <strong>Scientific Interests</strong>
                <span>Physics · Modern Physics · Mathematics</span>
              </div>
            </div>

            <div className="about-fact">
              <span className="fact-number">04</span>
              <div>
                <strong>Technical Direction</strong>
                <span>Full-Stack Software Development</span>
              </div>
            </div>

            <div className="about-fact">
              <span className="fact-number">05</span>
              <div>
                <strong>Purpose</strong>
                <span>Turning knowledge into useful solutions</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">WHY SPACE SCIENCE</span>
            <h2>Understanding the universe through connected disciplines.</h2>
            <p>
              Space Science attracts me because it brings together many areas
              that I enjoy. I want to understand not only what we discover
              about space, but also the scientific principles and technologies
              that make those discoveries possible.
            </p>
          </div>

          <div className="about-three-cards">
            <article className="about-modern-card">
              <span className="modern-card-icon">01</span>
              <h3>Physics</h3>
              <p>
                Physics gives me a way to understand the laws and physical
                processes behind the universe. I am especially interested in
                modern physics and the ideas that connect fundamental science
                with space.
              </p>
            </article>

            <article className="about-modern-card">
              <span className="modern-card-icon">02</span>
              <h3>Mathematics</h3>
              <p>
                Mathematics gives me the language for describing relationships,
                building models, analyzing systems, and approaching difficult
                scientific problems with structure.
              </p>
            </article>

            <article className="about-modern-card">
              <span className="modern-card-icon">03</span>
              <h3>Computation</h3>
              <p>
                Computation allows scientific ideas to become practical tools:
                simulations, calculations, data analysis, automation, and
                software systems that can support real work.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">WHY SOFTWARE DEVELOPMENT</span>
            <h2>I learn by building.</h2>
            <p>
              Software gives me a practical way to move from an idea or
              problem toward something that can be tested and improved.
            </p>
          </div>

          <div className="build-process">
            <div className="process-step">
              <span>01</span>
              <strong>Problem</strong>
              <p>Identify what needs to be solved.</p>
            </div>

            <div className="process-arrow">→</div>

            <div className="process-step">
              <span>02</span>
              <strong>Understand</strong>
              <p>Break the problem into smaller parts.</p>
            </div>

            <div className="process-arrow">→</div>

            <div className="process-step">
              <span>03</span>
              <strong>Design</strong>
              <p>Think about the system and its requirements.</p>
            </div>

            <div className="process-arrow">→</div>

            <div className="process-step">
              <span>04</span>
              <strong>Build</strong>
              <p>Turn the design into a working solution.</p>
            </div>

            <div className="process-arrow">→</div>

            <div className="process-step">
              <span>05</span>
              <strong>Test & Improve</strong>
              <p>Find weaknesses and make the solution better.</p>
            </div>
          </div>

          <div className="about-highlight">
            <div className="highlight-mark">"</div>
            <div>
              <span className="section-label">THE CONNECTION</span>
              <h2>
                Science helps me understand problems.
                <br />
                Mathematics helps me model them.
                <br />
                Programming helps me build solutions.
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container about-mission-grid">
          <div>
            <span className="section-label">WHAT MATTERS TO ME</span>
            <h2>Building skills with a purpose.</h2>
          </div>

          <div className="mission-card">
            <p className="mission-lead">
              I want my education and technical skills to eventually contribute
              to meaningful problems in Ethiopia and beyond.
            </p>

            <p>
              My goal is to become someone who can understand a difficult
              problem, break it into smaller parts, learn what is necessary,
              and build a useful solution.
            </p>

            <div className="mission-points">
              <span>Curiosity</span>
              <span>Problem Solving</span>
              <span>Continuous Learning</span>
              <span>Practical Impact</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-cta">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Interested in my work or academic direction?</h2>
          <p>
            I am interested in connecting with people who value education,
            practical problem solving, technology, science, and opportunities
            for young students to create meaningful solutions.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate("/contact")}
          >
            Start a Conversation →
          </button>
        </div>
      </section>
    </>
  );
}


