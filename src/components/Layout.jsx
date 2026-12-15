import React, { useEffect, useState } from "react";
import { site, navItems } from "../data/site";

export default function Layout({ children, path, navigate }) {
const [menuOpen, setMenuOpen] = useState(false);
const [theme, setTheme] = useState(() => {
  try {
    return localStorage.getItem("thomas-portfolio-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
});

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem("thomas-portfolio-theme", theme);
  } catch {}
}, [theme]);

const go = (href) => {
setMenuOpen(false);
navigate(href);
};

return (
<div className={`site-shell ${path === "/learnhub" ? "learnhub-shell" : ""}`}>
<header className="site-header">
<div className="container nav-container">
<button className="brand" onClick={() => go("/")} aria-label="Go to home">
<span className="brand-text">
<img src="/images/thomas-profile.jpg" alt="" />
</span>
</button>

      <nav id="primary-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Primary navigation">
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

      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          role="switch"
          aria-checked={theme === "light"}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <span className="theme-icon moon" aria-hidden="true">☾</span>
          <span className="theme-icon sun" aria-hidden="true">☀</span>
          <span className="theme-toggle-knob" aria-hidden="true"></span>
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main>{children}</main>

  <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-identity">
        <h3>{site.name}</h3>
        <p className="footer-role">Space Science Student · Full-Stack Developer</p>
        <p>Exploring science. Building technology. Creating impact.</p>
      </div>

      <div className="footer-right-sections">
        <div className="footer-navigation">
          <strong>Navigation</strong>
          <div className="footer-links">
              <button onClick={() => go("/")}>Home</button>
            <button onClick={() => go("/about")}>About</button>
            <button onClick={() => go("/journey")}>Journey</button>
            <button onClick={() => go("/academic")}>Academic</button>
            <button onClick={() => go("/skills")}>Skills</button>
            <button onClick={() => go("/projects")}>Projects</button>
            <button onClick={() => go("/vision")}>Vision</button>
          </div>
        </div>

        <div className="footer-connect">
          <strong>Connect</strong>
          <div className="footer-social-links">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Thomas on GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>

            <a
              href={site.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Thomas on Telegram"
              title="Telegram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M21.8 3.2 18.5 20c-.25 1.19-.92 1.49-1.87.93l-5.17-3.81-2.5 2.4c-.28.28-.52.52-1.06.52l.38-5.27 9.6-8.67c.42-.38-.09-.59-.65-.21L5.36 13.35.27 11.76c-1.1-.35-1.12-1.1.23-1.63L20.4 2.48c.92-.34 1.73.22 1.4.72Z" />
              </svg>
            </a>

            <a
              href={`mailto:${site.email}`}
              aria-label="Email Thomas"
              title="Email"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="container copyright footer-bottom-row">
      <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
      <span className="footer-made-with">
        Made with
        <svg className="footer-heart" viewBox="0 0 24 24" aria-label="love" role="img">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="currentColor" />
        </svg>
        <strong>by Thomas</strong>
      </span>
    </div>
  </footer>
</div>

);
}






