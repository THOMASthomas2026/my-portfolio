import React, { useEffect, useMemo, useState } from "react";

const modules = [
  { title: "React Hooks & State", progress: 100, state: "Complete", color: "mint" },
  { title: "Node.js & Express APIs", progress: 68, state: "Active now", color: "blue" },
  { title: "PostgreSQL Schemas & Joins", progress: 35, state: "In progress", color: "violet" },
  { title: "Auth & Production Deploy", progress: 0, state: "Upcoming", color: "orange" }
];

const checklistItems = [
  "Initialize pg.Pool with environment variables",
  "Handle connection errors gracefully",
  "Write Express middleware for query execution",
  "Run the endpoint test and get a 200 OK response"
];

const codeLines = [
  "const express = require('express');",
  "const { Pool } = require('pg');",
  "const router = express.Router();",
  "",
  "const pool = new Pool({",
  "  connectionString: process.env.DATABASE_URL,",
  "  max: 20,",
  "  idleTimeoutMillis: 30000,",
  "});",
  "",
  "router.get('/api/modules', async (req, res, next) => {",
  "  try {",
  "    const { rows } = await pool.query(",
  "      'SELECT * FROM modules ORDER BY id ASC'",
  "    );",
  "    res.status(200).json({ success: true, data: rows });",
  "  } catch (err) {",
  "    next(err);",
  "  }",
  "});",
  "",
  "module.exports = router;"
];

export default function LearnHub({ navigate }) {
  const [activeModule, setActiveModule] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem("learnhub-checklist")) || [true, true, true, false]; } catch { return [true, true, true, false]; }
  });
  const [hintOpen, setHintOpen] = useState(false);
  const [testStatus, setTestStatus] = useState("passed");
  const [search, setSearch] = useState("");
  const [note, setNote] = useState(() => localStorage.getItem("learnhub-note") || "");

  useEffect(() => localStorage.setItem("learnhub-checklist", JSON.stringify(checked)), [checked]);
  useEffect(() => localStorage.setItem("learnhub-note", note), [note]);

  const completed = checked.filter(Boolean).length;
  const lessonProgress = Math.round((completed / checklistItems.length) * 100);
  const visibleModules = useMemo(() => modules.filter((module) => module.title.toLowerCase().includes(search.toLowerCase())), [search]);
  const toggleChecklist = (index) => setChecked((items) => items.map((item, itemIndex) => itemIndex === index ? !item : item));
  const runTests = () => { setTestStatus("running"); window.setTimeout(() => setTestStatus("passed"), 700); };
  const continueLesson = () => { setChecked([true, true, true, true]); setTestStatus("passed"); };

  return (
    <div className="learnhub-app learnhub-modern">
      <header className="learnhub-modern-topbar">
        <button className="learnhub-modern-brand" type="button" onClick={() => navigate("/projects")}><span className="learnhub-modern-logo">L</span><span><strong>LearnHub</strong><small>learning workspace</small></span></button>
        <nav className="learnhub-modern-nav" aria-label="LearnHub navigation"><button className="active" type="button">Workspace</button><button type="button">Library</button><button type="button">My progress</button></nav>
        <div className="learnhub-modern-actions"><label className="learnhub-modern-search"><span>Search</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search course content" aria-label="Search course content" /><kbd>/</kbd></label><button className="learnhub-icon-button" type="button" aria-label="Notifications">Bell</button><span className="learnhub-modern-user">TT</span></div>
      </header>

      <div className="learnhub-modern-layout">
        <aside className="learnhub-modern-sidebar">
          <div className="learnhub-space-switcher"><span className="learnhub-space-icon">FS</span><div><small>Current track</small><strong>Full-Stack Track</strong></div><span className="learnhub-chevron">v</span></div>
          <div className="learnhub-sidebar-label">COURSE MAP <span>4 modules</span></div>
          <div className="learnhub-modern-module-list">
            {visibleModules.map((module) => {
              const moduleIndex = modules.indexOf(module) + 1;
              return <button type="button" key={module.title} className={`learnhub-modern-module ${activeModule === moduleIndex ? "active" : ""}`} onClick={() => setActiveModule(moduleIndex)}><span className={`learnhub-module-dot ${module.color}`} /><span className="learnhub-module-copy"><strong>{String(moduleIndex).padStart(2, "0")} {module.title}</strong><small>{module.state}</small></span><span className="learnhub-module-percent">{module.progress}%</span><i><b style={{ width: `${module.progress}%` }} /></i></button>;
            })}
          </div>
          <div className="learnhub-sidebar-bottom"><div className="learnhub-sidebar-label">YOUR MOMENTUM</div><div className="learnhub-momentum"><strong>64%</strong><span>+8% this week</span></div><i><b style={{ width: "64%" }} /></i><small>14 of 22 lessons completed</small><button type="button">View full syllabus <span>+</span></button></div>
        </aside>

        <main className="learnhub-modern-content">
          <div className="learnhub-modern-breadcrumb"><span>Workspace</span><b>/</b><span>API &amp; Database</span><b>/</b><strong>Lesson 2.4</strong></div>
          <section className="learnhub-modern-heading"><div><span className="learnhub-kicker">MODULE 02 <b>·</b> HANDS-ON LAB</span><h1>Express middleware<br /><em>&amp; PostgreSQL pooling</em></h1><p>Build a reliable API layer by reusing connections and keeping database work predictable.</p></div><div className="learnhub-lesson-meta"><span className="learnhub-live-dot">In progress</span><div><strong>18 min</strong><small>estimated time</small></div><div><strong>Intermediate</strong><small>difficulty</small></div></div></section>

          <section className="learnhub-focus-card"><div className="learnhub-focus-icon">02</div><div className="learnhub-focus-copy"><span>Today&apos;s focus</span><strong>One connection pool. Every request handled cleanly.</strong><small>Finish the last lab step to unlock the PostgreSQL schemas module.</small></div><div className="learnhub-focus-progress"><div className="learnhub-progress-ring"><strong>{lessonProgress || 60}%</strong><small>done</small></div><span>{completed} / 4 steps</span></div></section>

          <div className="learnhub-modern-grid">
            <section className="learnhub-lesson-card learnhub-lesson-main">
              <div className="learnhub-card-top"><div><span className="learnhub-card-eyebrow">LESSON NOTES</span><h2>Make database access reusable</h2></div><button className="learnhub-save-button" type="button">Saved</button></div>
              <div className="learnhub-tabs" role="tablist"><button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")} type="button">Overview</button><button className={activeTab === "build" ? "active" : ""} onClick={() => setActiveTab("build")} type="button">Build it</button><button className={activeTab === "notes" ? "active" : ""} onClick={() => setActiveTab("notes")} type="button">My notes</button></div>
              {activeTab === "overview" && <div className="learnhub-overview"><p>Instead of opening a new database connection for every request, this lesson keeps a small pool ready and lets Express borrow a connection when it needs one. That simple change makes the API easier to reason about and much kinder to the database.</p><div className="learnhub-principles"><article><span>01</span><div><strong>Reuse</strong><p>Keep a single pool available to the application.</p></div></article><article><span>02</span><div><strong>Pass context</strong><p>Let route handlers access the pool without hidden globals.</p></div></article><article><span>03</span><div><strong>Fail clearly</strong><p>Send database errors through Express&apos; error path.</p></div></article></div><div className="learnhub-callout"><span>Tip</span><p>Attach the pool once during app setup. Recreating it inside each request is a common source of connection problems.</p></div></div>}
              {activeTab === "build" && <div className="learnhub-build"><div className="learnhub-editor-toolbar"><span><i /> modules.js</span><span>JavaScript <b>⌄</b></span></div><pre>{codeLines.map((line, index) => <code key={`${line}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{line}</code>)}</pre><div className="learnhub-build-output"><span>GET /api/modules <b>200 OK</b></span><code>{'{ "success": true, "data": [...] }'}</code></div></div>}
              {activeTab === "notes" && <div className="learnhub-notes"><label htmlFor="learnhub-note">Keep a note for this lesson</label><textarea id="learnhub-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="What do you want to remember about connection pooling?" /><small>Saved locally in this browser.</small></div>}
            </section>

            <aside className="learnhub-modern-rail"><section className="learnhub-side-card"><div className="learnhub-side-card-title"><span>UP NEXT</span><b>02 / 04</b></div><strong>PostgreSQL schemas<br />&amp; joins</strong><p>See how related tables become useful API data.</p><button type="button" onClick={() => setActiveModule(3)}>Preview module <span>→</span></button></section><section className="learnhub-side-card learnhub-checklist-card"><div className="learnhub-side-card-title"><span>LAB CHECKLIST</span><b>{completed}/4</b></div>{checklistItems.map((item, index) => <label key={item}><input type="checkbox" checked={checked[index]} onChange={() => toggleChecklist(index)} /><span>{item}</span></label>)}<button className="learnhub-test-button" type="button" onClick={runTests}><span className={testStatus === "running" ? "running" : "passed"} />{testStatus === "running" ? "Running checks..." : "All checks passed"}</button></section><section className="learnhub-mentor-card"><span className="learnhub-mentor-avatar">TH</span><div><strong>Need a nudge?</strong><p>Try the code hint before moving on.</p><button type="button" onClick={() => setHintOpen(!hintOpen)}>{hintOpen ? "Hide hint" : "Show hint"}</button>{hintOpen && <code>req.app.locals.pool = pool;</code>}</div></section></aside>
          </div>
          <div className="learnhub-modern-footer"><button type="button" onClick={() => navigate("/projects")}>← Back to projects</button><span><i className={testStatus === "passed" ? "passed" : ""} /> Lesson saved automatically</span><button className="learnhub-continue" type="button" onClick={continueLesson}>Complete lesson <span>→</span></button></div>
        </main>
      </div>
    </div>
  );
}
