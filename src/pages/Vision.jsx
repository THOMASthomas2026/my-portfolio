import React from "react";
import PageTitle from "../components/PageTitle";

const directions = [
  {
    number: "01",
    label: "BUILD",
    title: "Software",
    text: "Build reliable, secure, and accessible digital systems that address practical needs in rural education, information access, and community services."
  },
  {
    number: "02",
    label: "UNDERSTAND",
    title: "Science",
    text: "Strengthen my knowledge of mathematics, physics, modern physics, and Space Science so I can investigate scientific and engineering challenges affecting communities."
  },
  {
    number: "03",
    label: "CONNECT",
    title: "Computation",
    text: "Apply programming, data analysis, and mathematical modeling to explore scientific problems and potential solutions for rural development."
  }
];

const developmentAreas = [
  {
    number: "01",
    title: "Advanced software engineering",
    text: "Improve architecture, testing, security, performance, and reliability so that the systems I build are practical, maintainable, and suitable for their users."
  },
  {
    number: "02",
    title: "Scientific computing",
    text: "Develop computational skills for mathematics, physics, simulation, and data analysis, with future applications in environmental monitoring, agriculture, and resource management where appropriate."
  },
  {
    number: "03",
    title: "Space Science",
    text: "Build deeper scientific understanding and explore how Space Science and Earth-observation technologies may help monitor environmental conditions and natural resources."
  },
  {
    number: "04",
    title: "Modern physics",
    text: "Explore the physical principles that explain the universe while strengthening the scientific reasoning and mathematical foundation needed for future research."
  },
  {
    number: "05",
    title: "Communication",
    text: "Improve my ability to explain technical ideas, listen to community needs, collaborate with others, and communicate solutions clearly to people with different backgrounds."
  },
  {
    number: "06",
    title: "Problem solving",
    text: "Learn to investigate real challenges, especially those affecting rural communities, and develop solutions that are affordable, testable, accessible, and realistic to maintain."
  }
];

export default function Vision() {
  return (
    <>
      <PageTitle
        eyebrow="VISION"
        title="Where I want this journey to lead."
        description="My vision is to connect software, science, and engineering with practical solutions for rural Ethiopia."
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
                  My goal is to become a strong Full-Stack Developer while continuing my education in Space Science. I want to connect these paths by using technology to investigate and address real problems, especially those affecting rural Ethiopian communities. I am passionate about helping people who have limited access to educational resources, reliable information, and useful digital services. I want to develop affordable, practical systems that respond to local needs rather than build technology for its own sake.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">02</span>

                <p>
                  As my academic foundation becomes stronger, I want to study advanced mathematics, physics, modern physics, and Space Science. I am also interested in how scientific and engineering knowledge can help us understand challenges involving agriculture, water resources, energy, environmental conditions, and rural infrastructure. I want to learn how to apply scientific reasoning to these problems while respecting local knowledge and the realities of the communities affected.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">03</span>

                <p>
                  In the future, I hope to explore scientific computing, data analysis, mathematical modeling, simulation, and space-related applications. These skills may help me investigate environmental conditions, interpret agricultural and resource-related information, and support better-informed decisions. I want to explore how technologies such as data analysis and Earth observation could contribute to rural development, while recognizing that useful solutions depend on reliable data, appropriate tools, and local understanding.
                </p>
              </div>


              <div className="vision-text-block">
                <span className="vision-block-number">04</span>

                <p>
                  I am strongly motivated to solve problems that affect rural communities, including my own community in Merhabete and similar places across Ethiopia. I want to listen to the people experiencing these challenges, understand their needs, and work with others to develop appropriate solutions. My projects are opportunities to learn how to identify a problem, design a solution, test it, and improve it. I believe technology should be affordable, accessible, reliable, and realistic to maintain in the places where it is needed.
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
              My next stage is about developing deeper skills that can help me build reliable technology, understand scientific problems, and contribute to practical solutions for rural Ethiopia.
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
                  I am still at an early stage of my academic and professional journey, and I know that meaningful change takes time. I want to build a strong foundation through university study, independent projects, practical experiments, and collaboration. I hope to gradually develop the skills needed to investigate rural challenges such as limited educational resources, difficulties accessing useful information, and gaps in essential services. Rather than claiming to have all the answers, I want to learn how to create and evaluate solutions responsibly.
                </p>

              </div>


              <div className="vision-goal-block">

                <span className="vision-goal-marker">
                  02
                </span>

                <p>
                  I want my future work to reflect both sides of my development: the ability to build reliable software and the ability to understand scientific problems deeply. My long-term ambition is to contribute to an Ethiopia where rural communities have better opportunities to access education, information, and appropriate technology. I want to help narrow the gap between technological progress and the needs of people living far from major urban centers. I also hope to encourage young people from rural backgrounds to believe that they can contribute to science, engineering, and innovation.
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
