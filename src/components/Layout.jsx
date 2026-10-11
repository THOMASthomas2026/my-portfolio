import React, { useEffect, useState } from "react";
import { site, navItems } from "../data/site";

export default function Layout({ children, path, navigate }) {
const [menuOpen, setMenuOpen] = useState(false);
const [theme, setTheme] = useState(() => {
try {
const saved = localStorage.getItem("thomas-portfolio-theme");
return saved === "light" ? "light" : "dark";
} catch {
return "dark";
}
});

useEffect(() => {
document.documentElement.dataset.theme = theme;
try {
localStorage.setItem("thomas-portfolio-theme", theme);
} catch {}
}, [theme]);

const go = (href) => {
setMenuOpen(false);
navigate(href);
};

return (
<div className="site-shell">
<header className="site-header">
<div className="container nav-container">
<button className="brand" onClick={() => go("/")} aria-label="Go to home">
<img src="/images/thomas-profile.jpg" alt="Thomas Tadege" className="brand-photo" />
<span className="brand-text">
<strong>Thomas Tadege</strong>
<small>Space Science · Full-Stack Development</small>
</span>
</button>

      <button
        className={`theme-toggle ${theme === "light" ? "is-light" : "is-dark"}`}
        type="button"
        role="switch"
        aria-checked={theme === "light"}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        <span className="theme-toggle-track-icon theme-toggle-moon" aria-hidden="true">☾</span>
        <span className="theme-toggle-track-icon theme-toggle-sun" aria-hidden="true">☀</span>
        <span className="theme-toggle-thumb" aria-hidden="true">
          {theme === "dark" ? "☾" : "☀"}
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
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.telegramUrl} target="_blank" rel="noreferrer">Telegram</a>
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

