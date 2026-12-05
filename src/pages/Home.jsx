import React from "react";
import { site } from "../data/site";

export default function Home({ navigate }) {
  return (
    <div className="home-page">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="editorial-grid" aria-hidden="true"></div>

        <div className="container editorial-hero-grid">
          <div className="editorial-portrait-card" aria-label="Thomas T. Eshibel portrait">
            <div className="editorial-portrait-ring">
              <img src="/images/thomas-profile.jpg" alt="Thomas T. Eshibel" />
            </div>
            <span>Thomas T. Eshibel</span>
          </div>
          <div className="editorial-copy">
            <p className="editorial-role"><span></span> Full-Stack Developer</p>
            <h1 id="hero-title">
              THOMAS T. ESHIBEL
            </h1>
          </div>

          <div className="editorial-profile">
            <div className="editorial-profile-glow" aria-hidden="true"></div>
            <img
              src="/images/thomas-profile.jpg"
              alt="Portrait of Thomas Tadege Eshibel"
            />
          </div>

          <div className="editorial-bottom">
            <p>
              <strong>Thomas T. Eshibel</strong>
              <span>Full-Stack Developer · Space Science Student</span>
            </p>
            <p>
              Building practical digital experiences through software,
              science, engineering, and creative problem-solving.
            </p>
          </div>

          <div className="editorial-actions">
            <button className="button-primary" onClick={() => navigate("/projects")}>
              View Projects <span>↗</span>
            </button>
            <button className="button-secondary" onClick={() => navigate("/contact")}>
              Contact Me
            </button>
          </div>

          <div className="editorial-social">
            <a href={site.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="editorial-index" aria-label="Portfolio sections">
        <div className="container">
          <button onClick={() => navigate("/about")}><span>01</span><strong>About</strong><em>Identity & background</em></button>
          <button onClick={() => navigate("/academic")}><span>02</span><strong>Academic</strong><em>Space Science</em></button>
          <button onClick={() => navigate("/projects")}><span>03</span><strong>Projects</strong><em>Selected work</em></button>
          <button onClick={() => navigate("/vision")}><span>04</span><strong>Vision</strong><em>Future direction</em></button>
        </div>
      </section>
    </div>
  );
}
