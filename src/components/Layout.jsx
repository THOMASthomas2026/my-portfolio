import React, { useState } from "react";
import { site, navItems } from "../data/site";

export default function Layout({ children, path, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (href) => {
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-container">

          <button className="brand" onClick={() => go("/")} aria-label="Go to home">
            <img
              src="/images/thomas-profile.jpg"
              alt="Thomas Tadege"
              className="brand-photo"
            />

            <span className="brand-text">
              <strong>Thomas Tadege</strong>
              <small>Space Science · Full-Stack Development</small>
            </span>
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <nav className={menuOpen ? "main-nav open" : "main-nav"}>
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className={path === item.path ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.path);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h3>{site.name}</h3>
            <p>{site.tagline}</p>
          </div>

          <div>
            <strong>Explore</strong>

            <div className="footer-links">
              <button onClick={() => go("/about")}>About</button>
              <button onClick={() => go("/academic")}>Academic</button>
              <button onClick={() => go("/projects")}>Projects</button>
              <button onClick={() => go("/vision")}>Vision</button>
            </div>
          </div>

          <div>
            <strong>Connect</strong>

            <div className="footer-links">
              <a href={`mailto:${site.email}`}>
                {site.email}
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="container copyright">
          © {new Date().getFullYear()} {site.name}. Built as a personal academic and professional portfolio.
        </div>
      </footer>
    </div>
  );
}
