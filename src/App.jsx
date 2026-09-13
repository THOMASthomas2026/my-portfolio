import { useMemo, useState } from 'react'
import './App.css'
import {
  academicProjects,
  featuredProject,
  journey,
  problemAreas,
  pythonProjects,
  site,
  skills,
  visionPoints,
} from './data/site'

const defaultForm = { name: '', email: '', message: '' }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const linkedInUrl = useMemo(() => {
    const value = import.meta.env.VITE_LINKEDIN_URL
    return value && /^https?:\/\//i.test(value) ? value : null
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  const validateForm = () => {
    const nextErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a message.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }

    setErrors({})
    setSubmitted(true)
    const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setForm(defaultForm)
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Thomas Tadege Eshibel home">
            <span className="brand-mark">
              <img
                src="/images/thomas-profile.jpg"
                alt=""
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span>TTE</span>
            </span>
            <span className="brand-text">
              <strong>Thomas Tadege</strong>
              <small>Student developer</small>
            </span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {site.navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero-section section-pad">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Student Developer • Space Science</p>
              <h1>{site.name}</h1>
              <h2>{site.title}</h2>
              <p className="hero-lead">{site.heroText}</p>

              <div className="cta-row">
                <a className="button primary" href="#projects">
                  View My Work
                </a>
                <a className="button secondary" href="#contact">
                  Contact Me
                </a>
                <a className="button tertiary" href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>

              <div className="micro-meta" aria-label="Personal profile summary">
                <span>{site.school}</span>
                <span>•</span>
                <span>First year complete, moving into second year</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-frame">
                <span className="orbital orbital-one" aria-hidden="true" />
                <span className="orbital orbital-two" aria-hidden="true" />
                <img
                  src="/images/thomas-profile.jpg"
                  alt={`${site.name} portrait`}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                    event.currentTarget.parentElement.classList.add('fallback-visible')
                  }}
                />
                <span className="portrait-fallback" aria-hidden="true">TTE</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container narrow">
            <div className="section-heading">
              <p className="eyebrow">About</p>
              <h3>Learning, building, and solving real problems.</h3>
            </div>

            <div className="about-grid">
              <div>
                <p>
                  I am <strong>{site.name}</strong>, a student at <strong>{site.school}</strong>
                  {' '}studying <strong>Space Science</strong>. I am in the transition from my first year into my second year,
                  and I am developing my programming skills while staying focused on how technology can be used to solve problems in the real world.
                </p>
              </div>
              <div>
                <p>
                  My interest in programming is rooted in problem solving. I am especially motivated by practical issues in rural communities,
                  including food waste, crop storage, cleaner cooking solutions, education technology, and engineering-based tools that can improve daily life.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad alt-section">
          <div className="container narrow">
            <div className="section-heading">
              <p className="eyebrow">Why I Build</p>
              <h3>Code + science + engineering + real-world problems.</h3>
            </div>
            <p className="lead-paragraph">
              For me, programming is not just about writing code. It is a tool for exploring solutions to meaningful problems. I want to use technology to improve access, efficiency,
              and practical outcomes in areas such as crop storage, cleaner cooking, food waste reduction, rural technology, and education.
            </p>
          </div>
        </section>

        <section id="skills" className="section-pad">
          <div className="container">
            <div className="section-heading center">
              <p className="eyebrow">Skills</p>
              <h3>Currently learning and building with a strong foundation.</h3>
            </div>

            <div className="skills-grid">
              {skills.map((group) => (
                <div key={group.category} className="skill-group">
                  <h4>{group.category}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad alt-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Featured Project</p>
              <h3>{featuredProject.title}</h3>
            </div>

            <article className="featured-project">
              <div className="project-content">
                <p className="project-status">{featuredProject.status}</p>
                <p>{featuredProject.description}</p>

                <div className="detail-grid">
                  <div>
                    <h4>Problem</h4>
                    <p>{featuredProject.problem}</p>
                  </div>
                  <div>
                    <h4>Solution</h4>
                    <p>{featuredProject.solution}</p>
                  </div>
                </div>

                <div className="feature-list-wrap">
                  <h4>Key Features</h4>
                  <ul className="feature-list">
                    {featuredProject.keyFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="tech-stack">
                  {featuredProject.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-insights">
                  <div>
                    <h4>Current Status</h4>
                    <p>{featuredProject.detailStatus}</p>
                  </div>
                  <div>
                    <h4>What I Learned</h4>
                    <p>{featuredProject.whatLearned}</p>
                  </div>
                  <div>
                    <h4>Potential Future Improvements</h4>
                    <ul>
                      {featuredProject.futureImprovements.map((improvement) => (
                        <li key={improvement}>{improvement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <div className="section-heading center">
              <p className="eyebrow">Programming Projects</p>
              <h3>Learning by building small, practical Python applications.</h3>
            </div>

            <div className="project-card-grid three-up">
              {pythonProjects.map((project) => (
                <article key={project.title} className="mini-project-card">
                  <span className="pill">{project.status}</span>
                  <h4>{project.title}</h4>
                  <p className="project-type">{project.type}</p>
                  <p>{project.description}</p>
                  <div className="tech-stack small-stack">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="academic" className="section-pad academic-section">
          <div className="container">
            <div className="section-heading center">
              <p className="eyebrow">Academic & Engineering Projects</p>
              <h3>Collaborative work that connects mathematics, science, and practical thinking.</h3>
            </div>

            <div className="project-card-grid academic-grid">
              {academicProjects.map((project) => (
                <article key={project.title} className="academic-card">
                  <div className="academic-badge">{project.area}</div>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section-pad">
          <div className="container">
            <div className="section-heading center">
              <p className="eyebrow">My Journey</p>
              <h3>From fundamentals to larger goals.</h3>
            </div>

            <div className="timeline">
              {journey.map((item) => (
                <div key={item.stage} className="timeline-item">
                  <span className="timeline-stage">{item.stage}</span>
                  <div className="timeline-line" aria-hidden="true" />
                  <p>{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad alt-section">
          <div className="container narrow">
            <div className="section-heading">
              <p className="eyebrow">Problems I Want to Solve</p>
              <h3>Areas I want to explore through technology.</h3>
            </div>

            <div className="problem-grid">
              {problemAreas.map((problem) => (
                <div key={problem} className="problem-item">
                  {problem}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vision" className="section-pad vision-section">
          <div className="container narrow">
            <div className="section-heading">
              <p className="eyebrow">Where I’m Going</p>
              <h3>Ambitious, realistic, and grounded in learning.</h3>
            </div>

            <div className="vision-list">
              {visionPoints.map((point) => (
                <div key={point} className="vision-point">
                  {point}
                </div>
              ))}
            </div>

            <div className="cosmos-link" aria-label="Code to cosmic ambition">
              <span>Code</span>
              <span className="arrow">→</span>
              <span>Engineering</span>
              <span className="arrow">→</span>
              <span>Science</span>
              <span className="arrow">→</span>
              <span>Space</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="container contact-grid">
            <div>
              <div className="section-heading left">
                <p className="eyebrow">Contact</p>
                <h3>Let’s build something meaningful.</h3>
              </div>

              <div className="contact-info">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub: {site.githubUser}
                </a>
                {linkedInUrl ? (
                  <a href={linkedInUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                ) : (
                  <span className="linkedin-disabled">LinkedIn pending</span>
                )}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <span className="error" id="name-error">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span className="error" id="email-error">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <span className="error" id="message-error">{errors.message}</span>}
              </div>

              <button type="submit" className="button primary full-width">
                Send Message
              </button>

              {submitted && <p className="success-message">Your email app is opening with your message ready to send.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-wrap">
          <div>
            <strong>{site.name}</strong>
            <p>{site.title}</p>
          </div>
          <div className="footer-links">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {linkedInUrl && (
              <a href={linkedInUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
          <p>© 2026 {site.name}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
