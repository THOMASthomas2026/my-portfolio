import React from "react";
import { site } from "../data/site";

export default function Home({ navigate }) {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">

          <div className="hero-content">

            <span className="eyebrow">
              SPACE SCIENCE · SOFTWARE · ENGINEERING
            </span>

            <h1>Thomas Tadege</h1>

            <h2>
              Space Science student building practical technology.
            </h2>

            <p className="hero-description">
              I am a Space Science student at Shaggar Institute of Technology, developing
              my skills in modern physics, scientific problem-solving, and
              software engineering.

              My work connects scientific understanding with practical
              technology. Through independent projects, I explore how
              programming, databases, and software systems can turn ideas
              into useful solutions to real-world problems.
            </p>

            <p className="hero-description">
              My work connects what I learn in mathematics, physics, engineering,
              and programming with real problems that can be understood,
              designed, tested, and improved.
            </p>

            <div className="hero-actions">

              <button
                className="primary-button"
                onClick={() => navigate("/projects")}
              >
                Explore My Projects →
              </button>

              <button
                className="secondary-button"
                onClick={() => navigate("/about")}
              >
                About Me
              </button>

            </div>

            <div className="hero-facts">

              <div>
                <strong>3.93 / 4.00</strong>
                <span>First-Year Cumulative</span>
              </div>

              <div>
                <strong>Space Science</strong>
                <span>Shaggar Institute of Technology</span>
              </div>

              <div>
                <strong>Full-Stack</strong>
                <span>Practical Development</span>
              </div>

            </div>

          </div>



          <div className="hero-profile-visual">

            <div className="hero-profile-heading">
              <span>A student working at the intersection</span>
              <strong>of science and technology.</strong>
            </div>


            <div className="hero-profile-orbit hero-profile-orbit-one"></div>
            <div className="hero-profile-orbit hero-profile-orbit-two"></div>


            <div className="hero-profile-concept hero-profile-top">
              <span className="hero-profile-number">01</span>
              <strong>SCIENCE</strong>
            </div>


            <div className="hero-profile-concept hero-profile-left">
              <span className="hero-profile-number">02</span>
              <strong>TECHNOLOGY</strong>
            </div>


            <div className="hero-profile-concept hero-profile-right">
              <span className="hero-profile-number">03</span>
              <strong>PROBLEM SOLVING</strong>
            </div>


            <div className="hero-profile-photo">

              <div className="hero-profile-photo-ring">

                <img
                  src="/images/thomas-profile.jpg"
                  alt="Thomas Tadege"
                  className="hero-profile-image"
                />

              </div>

            </div>


            <div className="hero-profile-line hero-profile-line-top"></div>
            <div className="hero-profile-line hero-profile-line-left"></div>
            <div className="hero-profile-line hero-profile-line-right"></div>


            <div className="hero-profile-bottom">

              <div>
                <strong>Science</strong>
                <span>Understanding principles</span>
              </div>

              <div>
                <strong>Technology</strong>
                <span>Building systems</span>
              </div>

              <div>
                <strong>Problem Solving</strong>
                <span>Solving real problems</span>
              </div>

            </div>

          </div>

        </div>
      </section>


      <section className="section section-muted">

        <div className="container">

          <div className="section-heading">

            <span className="section-label">
              PROFILE
            </span>

            <h2>
              A student working at the intersection of science and technology.
            </h2>

            <p>
              My studies provide a foundation in mathematics, physics, chemistry,
              engineering, and scientific thinking. Alongside my academic work,
              I develop practical software projects that help me turn ideas
              into working systems and learn through building and testing.
            </p>

          </div>


          <div className="three-column">

            <article className="info-card">

              <span>01</span>

              <h3>Science</h3>

              <p>
                I am particularly interested in modern physics and Space Science.
                I want to understand the principles governing the universe
                and explore how scientific knowledge can be applied through
                research, computation, and engineering.
              </p>

            </article>


            <article className="info-card">

              <span>02</span>

              <h3>Technology</h3>

              <p>
                I have developed practical experience with Python, web
                technologies, databases, APIs, backend systems, Git, and
                deployment.
              </p>

            </article>


            <article className="info-card">

              <span>03</span>

              <h3>Problem Solving</h3>

              <p>
                I enjoy taking a real problem, understanding its structure,
                designing a solution, testing it, and learning from what does
                not work.
              </p>

            </article>

          </div>

        </div>

      </section>
    </>
  );
}

