
"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "eLoop",
    category: "Computer vision · Machine learning",
    description:
      "A waste-classification project using YOLOv8s to recognise 19 material categories. The trained model achieved 87.80% Top-1 accuracy and 99.19% Top-5 accuracy.",
    tags: ["Python", "YOLOv8", "Computer Vision"],
    status: "Model evaluation",
    href: "https://nurudashboard.vercel.app/",
  },
  {
    number: "02",
    name: "Ugua Pole",
    category: "Agentic AI · Tool use",
    description:
      "An agentic AI challenge project exploring LangGraph, MCP, a locally run Qwen model, and an evaluation harness in a practical assistant workflow.",
    tags: ["LangGraph", "MCP", "Qwen", "Streamlit"],
    status: "Prototype",
    href: "https://github.com/katiah7/ugua-pole2",
  },
  {
    number: "03",
    name: "KNode",
    category: "Software engineering · Social impact",
    description:
      "A nonprofit-focused platform concept exploring how thoughtful software can support organisations and the communities they serve.",
    tags: ["Software Engineering", "Product Thinking"],
    status: "Project",
    href: "https://alya-frontend-dashboard.vercel.app/auth/login",
  },
];

const capabilities = [
  {
    title: "Applied AI & ML",
    detail:
      "Model development, evaluation, computer vision, and practical AI applications.",
  },
  {
    title: "Data",
    detail:
      "Working with data pipelines, analysis, retrieval, and information systems.",
  },
  {
    title: "Software engineering",
    detail:
      "Building usable applications and connecting models to real workflows.",
  },
];

export default function Home() {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleContactSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSubmissionStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/mqpbpzwz",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        setSubmissionStatus("success");
        form.reset();
      } else {
        setSubmissionStatus("error");
      }
    } catch {
      setSubmissionStatus("error");
    }
  }

  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#" aria-label="katia home">
          K.
        </a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-availability" href="#contact">
          <span className="status-dot" />
          Open to opportunities
        </a>
      </nav>

      <section className="hero shell">
        <div className="eyebrow">
          <span /> APPLIED AI · MACHINE LEARNING · DATA
        </div>

        <h1>
          Building intelligent systems for{" "}
          <em>problems that matter.</em>
        </h1>

        <div className="hero-bottom">
          <p className="hero-copy">
            I’m Katia, an engineer exploring applied AI, machine
            learning, data, and software engineering. I’m interested in
            turning ideas into useful, thoughtful technology.
          </p>

          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore my work <span>↘</span>
            </a>

            <a
              className="text-link"
              href="https://github.com/katiah7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="hero-index">
          <span>PORTFOLIO / 2026</span>
          <span>NAIROBI, KE · WORKING GLOBALLY</span>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>
                Projects & experiments<span>.</span>
              </h2>
            </div>

            <p className="section-note">
              A selection of things I’ve built, explored, and learned from.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-main">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-aside">
                  <span className="project-status">
                    {project.status}
                  </span>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} project`}
                  >
                    ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="work-footnote">
            Project links currently point to my GitHub profile;
            individual repository links will be added during the next update.
          </p>
        </div>
      </section>

      <section className="about-section shell" id="about">
        <div className="about-label">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <span>01 / 02</span>
        </div>

        <div className="about-content">
          <h2>
            Curious by nature.
            <br />
            <em>Practical by design.</em>
          </h2>

          <p className="about-copy">
            I’m interested in technology that does more than demonstrate
            what’s possible. I want to understand the problem, build with
            intention, evaluate what works, and keep improving.
          </p>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <div className="capability" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell">
          <div className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow">04 / GET IN TOUCH</p>

              <h2>
                Have something
                <br />
                <em>interesting in mind?</em>
              </h2>

              <p className="contact-copy">
                I'm interested in thoughtful collaborations, applied AI
                projects, and opportunities to build technology that matters.
                If something comes to mind, I'd love to hear from you.
              </p>

              <div className="contact-alternatives">
                <a
                  href="https://github.com/katiah7"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/nicole-katia/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleContactSubmit}
            >
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="How should I address you?"
                  required
                  disabled={submissionStatus === "sending"}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  disabled={submissionStatus === "sending"}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  What would you like to discuss?
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a little about what you have in mind..."
                  rows={5}
                  required
                  disabled={submissionStatus === "sending"}
                />
              </div>

              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="form-honeypot"
              />

              <input
                type="hidden"
                name="_subject"
                value="New portfolio enquiry"
              />

              <button
                type="submit"
                className="contact-submit"
                disabled={submissionStatus === "sending"}
              >
                {submissionStatus === "sending"
                  ? "Sending..."
                  : "Send message ↗"}
              </button>

              <p className="form-feedback" aria-live="polite">
                {submissionStatus === "success" &&
                  "Thank you for reaching out. Your message has been sent."}

                {submissionStatus === "error" &&
                  "Something went wrong. Please try again in a moment."}
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
