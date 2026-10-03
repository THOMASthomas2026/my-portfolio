import React from "react";
import PageTitle from "../components/PageTitle";

const directions = [
  {
    number: "01",
    label: "BUILD",
    title: "Software",
    text: "Strong full-stack engineering and system-building ability."
  },
  {
    number: "02",
    label: "UNDERSTAND",
    title: "Science",
    text: "Deeper mathematics, physics, modern physics, and Space Science."
  },
  {
    number: "03",
    label: "CONNECT",
    title: "Computation",
    text: "Use programming as a tool for scientific and engineering problems."
  }
];

const developmentAreas = [
  {
    number: "01",
    title: "Advanced software engineering",
    text: "Improve architecture, testing, security, performance, deployment, maintainability, and reliability."
  },
  {
    number: "02",
    title: "Scientific computing",
    text: "Develop stronger computational tools for mathematics, physics, simulation, and scientific data analysis."
  },
  {
    number: "03",
    title: "Space Science",
    text: "Continue building deeper scientific understanding as my university studies progress."
  },
  {
    number: "04",
    title: "Modern physics",
    text: "Explore the physical ideas that help explain the universe and strengthen my scientific foundation."
  },
  {
    number: "05",
    title: "Communication",
    text: "Become more confident explaining technical and scientific ideas clearly to different audiences."
  },
  {
    number: "06",
    title: "Problem solving",
    text: "Keep practicing how to turn unclear real-world problems into structured, testable solutions."
  }
];

export default function Vision() {
  return (
    <>
      <PageTitle
        eyebrow="VISION"
        title="Where I want this journey to lead."
        description="I want to grow at the intersection of software, science, mathematics, physics, engineering, and Space Science."
      />

      {/* =====================================================
          LONG-TERM DIRECTION
          ===================================================== */}

      <section className="section vision-direction-section">

        <div className="container">

          <div className="vision-direction-layout">

            <div className="vision-direction-intro">

              <span className="section-label">
                LONG-TERM DIRECTION
              </span>

              <h2>
                Become a strong software developer without leaving science behind.
              </h2>

            </div>


            <div className="vision-direction-content">

              <div className="vision-text-block">
                <span className="vision-block-number">01</span>

                <p>
                  My goal is to become a strong Full-Stack Developer while
                  continuing my education and development in Space Science.
                  I do not want these paths to remain separate. I want software
                  to become one of the tools through which I understand and
                  work on scientific and engineering problems.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">02</span>

                <p>
                  As my academic foundation becomes stronger, I want to study
                  more advanced physics and mathematics when they become
                  relevant to Space Science. I am especially interested in
                  modern physics and the computational side of scientific work.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">03</span>

                <p>
                  In the future, this could lead toward scientific computing,
                  data analysis, simulation, software for scientific systems,
                  space-related applications, and other areas where computation
                  helps answer difficult scientific questions.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">04</span>

                <p>
                  I also want to keep developing the ability to identify
                  problems around me and approach them systematically. My
                  projects are not only demonstrations of technology; they are
                  part of learning how to understand a problem, design a
                  solution, test it, and improve it.
                </p>
              </div>

            </div>

          </div>


          {/* THREE DIRECTIONS */}

          <div className="vision-direction-cards">

            {directions.map((direction) => (
              <article
                className="vision-direction-card-new"
                key={direction.number}
              >

                <div className="vision-direction-card-top">

                  <span className="vision-direction-number">
                    {direction.number}
                  </span>

                  <span className="vision-direction-label">
                    {direction.label}
                  </span>

                </div>

                <h3>
                  {direction.title}
                </h3>

                <p>
                  {direction.text}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          NEXT DEVELOPMENT AREAS
          ===================================================== */}

      <section className="section section-muted vision-development-section">

        <div className="container">

          <div className="section-heading vision-development-heading">

            <span className="section-label">
              NEXT DEVELOPMENT AREAS
            </span>

            <h2>
              What I want to strengthen
            </h2>

            <p>
              My next stage is about going deeper rather than simply collecting
              more technologies.
            </p>

          </div>


          <div className="vision-development-grid">

            {developmentAreas.map((area) => (
              <article
                className="vision-development-card"
                key={area.number}
              >

                <div className="development-card-top">

                  <span>
                    {area.number}
                  </span>

                  <div className="development-line" />

                </div>

                <h3>
                  {area.title}
                </h3>

                <p>
                  {area.text}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          THE BIGGER GOAL
          ===================================================== */}

      <section className="section vision-bigger-goal-section">

        <div className="container">

          <div className="vision-bigger-goal">

            <div className="vision-bigger-heading">

              <span className="section-label">
                THE BIGGER GOAL
              </span>

              <h2>
                Build useful things today while preparing for difficult
                problems tomorrow.
              </h2>

            </div>


            <div className="vision-bigger-content">

              <div className="vision-goal-block">

                <span className="vision-goal-marker">
                  01
                </span>

                <p>
                  I am still at an early stage of my academic and professional
                  journey. I do not expect to know everything now. My goal is
                  to build a strong foundation, keep learning, and gradually
                  take on more difficult scientific and engineering problems.
                </p>

              </div>


              <div className="vision-goal-block">

                <span className="vision-goal-marker">
                  02
                </span>

                <p>
                  I want my future work to reflect both sides of my development:
                  the ability to build reliable software and the ability to
                  understand scientific problems deeply.
                </p>

              </div>

            </div>


            <div className="vision-signature">

              <div className="vision-signature-line" />

              <div>

                <h3>
                  Thomas Tadege Eshibel
                </h3>

                <p>
                  Building with code. Exploring with science. Solving real problems.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}
