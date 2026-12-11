import React from "react";
import PageTitle from "../components/PageTitle";

const careerDirections = [
  {
    number: "01",
    label: "SECURE",
    title: "External Security Testing",
    text: "My goal is to become a skilled Cybersecurity Engineer specializing in ethical hacking and black-box penetration testing. I want to understand how systems, applications, and networks can be attacked so vulnerabilities are identified before malicious actors exploit them.",
    accent: "01"
  },
  {
    number: "02",
    label: "UNDERSTAND",
    title: "Scientific Foundations",
    text: "While continuing my education in Space Science, I want to strengthen my foundations in mathematics, physics, computer science, networking, operating systems, and programming. Scientific reasoning will help me understand complex security challenges.",
    accent: "02"
  },
  {
    number: "03",
    label: "INVESTIGATE",
    title: "Research & Assessment",
    text: "I want to specialize in penetration testing, vulnerability assessment, web application security, network security, and security research. My goal is to test authorized systems, evaluate impact, communicate findings, and support responsible fixes.",
    accent: "03"
  },
  {
    number: "04",
    label: "PROTECT",
    title: "Safer Digital Communities",
    text: "I am motivated to make digital technology safer and more accessible for rural Ethiopian communities, including Merhabete. Security should be practical, affordable, ethical, and understandable as essential services become increasingly digital.",
    accent: "04"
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
        title="Cybersecurity Engineer | Learning and Aspiring Black-Hat Hacker"
        description="Combining scientific thinking, ethical hacking, and security research to build a safer digital future."
      />

      {/* =====================================================
          LONG-TERM DIRECTION
          ===================================================== */}

      <section className="section vision-direction-section">

        <div className="container">

          <div className="career-vision-heading">
            <div>
              <span className="section-label">LONG-TERM DIRECTION</span>
              <h2>Become a Cybersecurity Engineer without Leaving Science Behind.</h2>
            </div>
            <p>Cybersecurity Engineer | Learning and Aspiring Black-Hat Hacker</p>
          </div>

          <div className="cyber-career-grid">
            {careerDirections.map((direction) => (
              <article className="cyber-career-card" key={direction.number}>
                <div className="cyber-card-top">
                  <span className="cyber-card-number">{direction.number}</span>
                  <span className="cyber-card-label">{direction.label}</span>
                  <span className={`cyber-card-mark mark-${direction.number}`} aria-hidden="true"></span>
                </div>
                <h3>{direction.title}</h3>
                <p>{direction.text}</p>
              </article>
            ))}
          </div>

          <article className="cyber-philosophy-card">
            <div>
              <span>01 BUILD</span>
              <h3>MY PHILOSOPHY</h3>
            </div>
            <p>
              I believe strong cybersecurity begins with curiosity, scientific
              thinking, continuous learning, and responsible experimentation.
              Every system has weaknesses worth understanding, and every
              security assessment should contribute to making that system stronger.
            </p>
          </article>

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
