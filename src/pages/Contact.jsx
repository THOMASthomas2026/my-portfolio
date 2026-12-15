import React from "react";
import PageTitle from "../components/PageTitle";
import { site } from "../data/site";

import {
  FaEnvelope,
  FaGithub,
  FaTelegramPlane,
  FaGraduationCap,
  FaHandshake,
  FaCompass,
  FaLightbulb,
  FaArrowRight,
  FaExternalLinkAlt,
  FaCheck,
  FaWhatsapp,
  FaLinkedin,
  FaMapMarkerAlt
} from "react-icons/fa";

const reasons = [
  {
    number: "01",
    icon: <FaGraduationCap />,
    title: "Academic Opportunities",
    text: "Scholarships, educational opportunities, academic programs, and discussions related to Space Science."
  },
  {
    number: "02",
    icon: <FaHandshake />,
    title: "Project Collaboration",
    text: "Technology, engineering, software, or practical problem-solving projects."
  },
  {
    number: "03",
    icon: <FaCompass />,
    title: "Mentorship & Guidance",
    text: "Conversations with people who can provide technical, academic, or professional guidance."
  },
  {
    number: "04",
    icon: <FaLightbulb />,
    title: "Ideas & Opportunities",
    text: "Interesting ideas, events, communities, and opportunities for learning and building."
  }
];

export default function Contact() {

  const [status, setStatus] = React.useState("idle");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields before sending.");
      setIsSubmitting(false);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage("Contact form is not configured. Please email me directly instead.");
      setIsSubmitting(false);
      return;
    }

    formData.append("access_key", accessKey);
    formData.append("subject", "New Contact Message — Thomas Tadege Portfolio");
    formData.append("from_name", "Thomas Tadege Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "The message could not be delivered. Please try again or email me directly.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unable to connect to the messaging service. Please try again or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle
        eyebrow="CONTACT"
        title="Let's connect."
        description="If you would like to discuss my projects, academic interests, scholarship opportunities, collaboration, or future ideas, I would be glad to hear from you."
      />

      <section className="contact-page">

        {/* =====================================================
            INTRODUCTION
            ===================================================== */}

        <div className="container contact-intro">

          <div className="contact-intro-badge">
            <span className="badge-mark">+</span>
            OPEN TO MEANINGFUL CONVERSATIONS
          </div>

          <h2>
            Connect around{" "}
            <span>ideas, learning, and opportunities.</span>
          </h2>

          <p>
            I am interested in connecting with people who value education,
            practical problem solving, technology, science, and opportunities
            for young students to create meaningful solutions.
          </p>

        </div>


        {/* =====================================================
            WHY CONTACT ME
            ===================================================== */}

        <section className="contact-reasons-section">

          <div className="container">

            <div className="contact-section-heading centered">

              <span className="section-label">
                WHY CONTACT ME?
              </span>

              <h2>
                Things worth starting a conversation about.
              </h2>

              <p>
                I am especially interested in conversations that can lead to
                learning, collaboration, or meaningful opportunities.
              </p>

            </div>


            <div className="contact-reasons">

              {reasons.map((reason) => (
                <article
                  className="contact-reason"
                  key={reason.number}
                >

                  <div className="reason-top">

                    <span className="reason-number">
                      {reason.number}
                    </span>

                    <span className="reason-icon">
                      {reason.icon}
                    </span>

                  </div>

                  <h3>
                    {reason.title}
                  </h3>

                  <p>
                    {reason.text}
                  </p>

                </article>
              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            DIRECT CONTACT
            ===================================================== */}

        <section className="contact-direct-section">

          <div className="container">

            <div className="contact-section-heading">

              <div>

                <span className="section-label">
                  DIRECT CONTACT
                </span>

                <h2>
                  Choose how you would like to reach me.
                </h2>

              </div>

            </div>


            <div className="contact-channels">

              {/* EMAIL */}

              <a
                href={`mailto:${site.email}`}
                className="contact-big-card"
              >

                <div className="contact-card-top">

                  <div className="contact-card-icon email-icon">
                    <FaEnvelope />
                  </div>

                  <span className="contact-card-number">
                    01
                  </span>

                </div>


                <div className="contact-card-content">

                  <span>
                    EMAIL
                  </span>

                  <h3>
                    {site.email}
                  </h3>

                  <p>
                    Academic, scholarship, professional, and project-related
                    communication.
                  </p>

                </div>


                <div className="contact-card-arrow">
                  <FaArrowRight />
                </div>

              </a>


              {/* GITHUB */}

              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="contact-big-card"
              >

                <div className="contact-card-top">

                  <div className="contact-card-icon github-icon">
                    <FaGithub />
                  </div>

                  <span className="contact-card-number">
                    02
                  </span>

                </div>


                <div className="contact-card-content">

                  <span>
                    GITHUB
                  </span>

                  <h3>
                    THOMASthomas2026
                  </h3>

                  <p>
                    Explore my projects, source code, and practical software
                    development work.
                  </p>

                </div>


                <div className="contact-card-arrow">
                  <FaExternalLinkAlt />
                </div>

              </a>


              {/* TELEGRAM */}

              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-big-card"
              >

                <div className="contact-card-top">

                  <div className="contact-card-icon telegram-icon">
                    <FaTelegramPlane />
                  </div>

                  <span className="contact-card-number">
                    03
                  </span>

                </div>


                <div className="contact-card-content">

                  <span>
                    TELEGRAM
                  </span>

                  <h3>
                    @saintgebrel
                  </h3>

                  <p>
                    Direct communication for conversations, ideas, and
                    opportunities.
                  </p>

                </div>


                <div className="contact-card-arrow">
                  <FaExternalLinkAlt />
                </div>

              </a>
              {/* WHATSAPP */}
              <a href={site.whatsappUrl} target="_blank" rel="noreferrer" className="contact-big-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon whatsapp-icon"><FaWhatsapp /></div>
                  <span className="contact-card-number">04</span>
                </div>
                <div className="contact-card-content">
                  <span>WHATSAPP</span>
                  <h3>Message me</h3>
                </div>
                <div className="contact-card-arrow"><FaExternalLinkAlt /></div>
              </a>

              {/* LINKEDIN */}
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer" className="contact-big-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon linkedin-icon"><FaLinkedin /></div>
                  <span className="contact-card-number">05</span>
                </div>
                <div className="contact-card-content">
                  <span>LINKEDIN</span>
                  <h3>Thomas Tadege</h3>
                  <p>Connect with me professionally and follow my academic and technical journey.</p>
                </div>
                <div className="contact-card-arrow"><FaExternalLinkAlt /></div>
              </a>

              {/* LOCATION */}
              <a href="https://www.google.com/maps/search/?api=1&query=Addis+Ababa%2C+Ethiopia" target="_blank" rel="noreferrer" className="contact-big-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon location-icon"><FaMapMarkerAlt /></div>
                  <span className="contact-card-number">06</span>
                </div>
                <div className="contact-card-content">
                  <span>LOCATION</span>
                  <h3>{site.location}</h3>
                  <p>My public location in Ethiopia.</p>
                </div>
                <div className="contact-card-arrow"><FaExternalLinkAlt /></div>
              </a>

            </div>

          </div>

        </section>


        {/* =====================================================
            SEND A MESSAGE
            ===================================================== */}

        <section className="contact-form-section">

          <div className="container">

            <div className="contact-form-layout">


              <div className="contact-form-info">

                <span className="section-label">
                  SEND A MESSAGE
                </span>

                <h2>
                  Have something{" "}
                  <span>worth discussing?</span>
                </h2>

                <p>
                  Send me a message with your question, idea, opportunity,
                  project, or collaboration proposal.
                </p>


                <div className="form-info-points">

                  <div>
                    <span>
                      <FaCheck />
                    </span>
                    <strong>
                      Academic discussions
                    </strong>
                  </div>

                  <div>
                    <span>
                      <FaCheck />
                    </span>
                    <strong>
                      Project collaboration
                    </strong>
                  </div>

                  <div>
                    <span>
                      <FaCheck />
                    </span>
                    <strong>
                      Scholarship opportunities
                    </strong>
                  </div>

                  <div>
                    <span>
                      <FaCheck />
                    </span>
                    <strong>
                      Technology & science ideas
                    </strong>
                  </div>

                </div>

              </div>


              <form
                className="contact-form-card"
                onSubmit={handleSubmit}
              >

                <div className="form-row">

                  <label>
                    Name

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      required
                    />

                  </label>


                  <label>
                    Email

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />

                  </label>

                </div>


                <label>
                  Message

                  <textarea
                    name="message"
                    placeholder="Write your message here..."
                    required
                  />

                </label>


                <button
                  type="submit"
                  className="contact-submit"
                  disabled={isSubmitting}
                >

                  <span>
                    {isSubmitting ? "Sending…" : "Send message"}
                  </span>

                  <strong>
                    <FaArrowRight />
                  </strong>

                </button>

                {errorMessage && (
                  <div className="form-error-message" role="alert">
                    <strong>Message could not be sent</strong>
                    <small>{errorMessage}</small>
                  </div>
                )}


                {status === "success" ? (
                  <div className="form-success-message" role="status">
                    <span className="form-success-icon">
                      <FaCheck />
                    </span>
                    <div>
                      <strong>Message sent successfully</strong>
                      <small>
                        Thank you for reaching out. Your message has been delivered.
                      </small>
                    </div>
                  </div>
                ) : (
                  <small className="form-note">
                    Your message will be delivered directly to my email.
                  </small>
                )}

              </form>

            </div>

          </div>

        </section>


        {/* =====================================================
            FINAL CTA
            ===================================================== */}

        <section className="contact-final-section">

          <div className="container">

            <div className="contact-final-card">

              <div>

                <span className="section-label">
                  LET'S BUILD SOMETHING MEANINGFUL
                </span>

                <h2>
                  A conversation can be the beginning of an opportunity.
                </h2>

              </div>


              <a
                href={`mailto:${site.email}`}
                className="contact-final-button"
              >

                <FaEnvelope />

                <span>
                  Email me
                </span>

                <b>
                  <FaArrowRight />
                </b>

              </a>

            </div>

          </div>

        </section>

      </section>
    </>
  );
}
