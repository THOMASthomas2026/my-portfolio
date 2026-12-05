import React from "react";
import { site } from "../data/site";

export default function Home({ navigate }) {
  return (
    <div className="home-page">
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="editorial-grid" aria-hidden="true"></div>

        <div className="container editorial-hero-grid">
          <div className="editorial-portrait-card" aria-label="Thomas T. Eshibel portrait with science, technology, and problem-solving interests">
            <div className="editorial-orbit-rings" aria-hidden="true">
              <span className="orbit-ring orbit-ring-outer"></span>
              <span className="orbit-ring orbit-ring-middle"></span>
              <span className="orbit-crosshair orbit-crosshair-horizontal"></span>
              <span className="orbit-crosshair orbit-crosshair-vertical"></span>
            </div>
            <div className="editorial-orbit-label orbit-label-science">
              <span>01</span><strong>SCIENCE</strong>
            </div>
            <div className="editorial-orbit-label orbit-label-technology">
              <span>02</span><strong>TECHNOLOGY</strong>
            </div>
            <div className="editorial-orbit-label orbit-label-problem">
              <span>03</span><strong>PROBLEM SOLVING</strong>
            </div>
            <div className="editorial-orbit-label orbit-label-security">
              <span>04</span><strong>SECURITY</strong>
            </div>
            <div className="editorial-portrait-ring">
              <img src="/images/thomas-profile.jpg" alt="Thomas T. Eshibel" />
            </div>
          </div>
          <div className="editorial-copy">
            <p className="editorial-role"><span></span> Full-Stack Developer</p>
            <h1 id="hero-title">
              THOMAS T.<br />ESHIBEL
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

      <section className="home-details-strip" aria-label="Academic achievement and phone contact">
        <div className="container home-details-grid">
          <article className="home-detail-card home-gpa-card">
            <span className="home-detail-label">ACADEMIC SNAPSHOT</span>
            <div className="home-gpa-value">
              <strong>3.93</strong>
              <span>/ 4.00</span>
            </div>
            <p>First-year cumulative GPA · Space Science</p>
          </article>
          <a className="home-detail-card home-phone-card" href="tel:+251934216337">
            <span className="home-detail-label">PHONE / DIRECT CONTACT</span>
            <strong>+251-934-216-337</strong>
            <span className="home-phone-action">Call Thomas <span aria-hidden="true">↗</span></span>
          </a>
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
