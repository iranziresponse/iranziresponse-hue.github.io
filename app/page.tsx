import Image from "next/image";
import { ProjectGallery, type ProjectSlide } from "./project-gallery";
import { SiteHeader } from "./site-controls";

const projects = [
  {
    name: "VisitKla",
    type: "Local navigation",
    description:
      "Landmark-based directions and boda fare guidance for Zone 1 of Kampala. A focused MVP built around local landmarks rather than road distances.",
    demo: "https://visitkla.spriteteam.com",
    source: "https://github.com/iranziresponse/VisitKla",
    slides: [
      { src: "/images/visitkla-boda.png", alt: "VisitKla boda rider artwork", caption: "Landmark-first Kampala routes", fit: "contain" },
      { src: "/images/visitkla-top.png", alt: "Top view of a boda rider and motorcycle", caption: "Boda mode, route view", fit: "contain" },
    ] satisfies ProjectSlide[],
  },
  {
    name: "Lumela",
    type: "Community map",
    description:
      "A community map for sharing and checking local power status, with reports tied to where people are.",
    demo: "https://lumela-self.vercel.app",
    source: "https://github.com/iranziresponse/lumela",
    slides: [
      { src: "/images/lumela-panel.png", alt: "Lumela power report controls and status", caption: "Community power reports", fit: "contain" },
      { src: "/images/lumela-status.png", alt: "Lumela live status summary", caption: "Live network status" },
    ] satisfies ProjectSlide[],
  },
  {
    name: "Nuru",
    type: "Document workflow",
    description:
      "Turns receipts, invoices and statements into an Excel file on your own machine, highlighting what a person should check. On 150 held-out public receipts (a Malaysian dataset) it got 393 of 450 fields exactly right, and the benchmark can be rerun. Real invoices and statements are not yet measured.",
    source: "https://github.com/iranziresponse/nuru-extract",
    slides: [
      { src: "/images/nuru-scan.png", alt: "Nuru document scan screen", caption: "Scan a document" },
      { src: "/images/nuru-ledger.png", alt: "Nuru searchable document ledger", caption: "A local document ledger" },
      { src: "/images/nuru-audit.png", alt: "Nuru metadata-only audit trail", caption: "Review the audit trail" },
    ] satisfies ProjectSlide[],
  },
  {
    name: "studyBuddy",
    type: "Learning tools",
    description:
      "An AI study companion exploring tutoring, document analysis, and academic planning in one study flow.",
    demo: "https://v0-study-buddy-setup.vercel.app",
    source: "https://github.com/iranziresponse/studyBuddy",
    slides: [
      { src: "/images/studybuddy-landing.png", alt: "Study Buddy tutor and planner landing page", caption: "Your AI tutor and study planner" },
      { src: "/images/studybuddy-features.png", alt: "Study Buddy teaching, PDF analysis, active recall, and timetable features", caption: "Tools for deeper study", fit: "contain" },
    ] satisfies ProjectSlide[],
  },
];

const contributions = [
  {
    project: "Inspect AI",
    summary:
      "Reported a flaky wall-clock assertion in the traceback cache tests. The maintainers accepted the report and merged a deterministic test from another contributor.",
    links: [
      { label: "Bug report", href: "https://github.com/UKGovernmentBEIS/inspect_ai/issues/7063" },
      { label: "Merged fix", href: "https://github.com/UKGovernmentBEIS/inspect_ai/pull/7106" },
    ],
  },
  {
    project: "uutils coreutils",
    summary:
      "Reproduced a tail -f /dev/null failure under SELinux, compared it with GNU coreutils 9.12, and wrote the initial Rust fix. The pull request is open.",
    links: [
      { label: "Reproduction", href: "https://github.com/uutils/coreutils/issues/17250#issuecomment-7475248731" },
      { label: "Pull request", href: "https://github.com/uutils/coreutils/pull/17333" },
    ],
  },
  {
    project: "Rockcraft (Canonical)",
    summary:
      "Added an integration test for a long-build-path console script shebang case. The pull request is open.",
    links: [{ label: "Pull request", href: "https://github.com/canonical/rockcraft/pull/1498" }],
  },
  {
    project: "inspect-podman",
    summary:
      "Wrote a reproduction on rootless Podman and verified that a proposed patch fixed a Compose-file collision in the tested scenario.",
    links: [
      { label: "Test results and script", href: "https://github.com/VectorInstitute/inspect-podman/pull/129#issuecomment-7468942946" },
    ],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero-band" id="top" aria-labelledby="hero-title">
          <div className="page-container hero-layout">
            <div className="hero-copy">
              <p className="hero-eyebrow">Makerere University <span aria-hidden="true">·</span> Kampala, Uganda</p>
              <h1 id="hero-title">
                I turn everyday friction into <span className="hero-title-accent">useful software.</span>
              </h1>
              <p className="hero-lead">
                I am Response Iranzi. I build practical tools for learning, work, and life in Kampala, and I measure them before I trust them.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="https://orch.spriteteam.com">Explore Orch</a>
                <a className="button button-secondary" href="#work">Selected work</a>
              </div>
            </div>
            <figure className="portrait-block">
              <div className="portrait-frame">
                <Image
                  src="/images/response-iranzi.jpg"
                  alt="Response Iranzi, software engineer in Kampala"
                  fill
                  sizes="(max-width: 760px) 90vw, (max-width: 1100px) 40vw, 440px"
                  className="portrait-image"
                  loading="eager"
                />
              </div>
              <figcaption>Response Iranzi <span>Software engineer</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="projects-section section-space" id="work" aria-labelledby="projects-title">
          <div className="page-container">
            <div className="section-heading">
              <p className="section-kicker">Selected work</p>
              <h2 id="projects-title">Small ideas, made useful.</h2>
              <p>Four independent projects, shaped around the everyday problems they set out to solve.</p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.name}>
                  <ProjectGallery name={project.name} slides={project.slides} />
                  <div className="project-card-copy">
                    <p className="project-type">
                      <span>{project.type}</span>
                      <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                    </p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-links">
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Try the demo</a>}
                      <a href={project.source} target="_blank" rel="noreferrer">View source</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="oss-section section-space" id="open-source" aria-labelledby="oss-title">
          <div className="page-container">
            <div className="section-heading">
              <p className="section-kicker">Open source</p>
              <h2 id="oss-title">Reproduce first, then fix.</h2>
              <p>Contributions to projects I use, with the evidence linked so you can check each one. Status is as of December 2026.</p>
            </div>
            <ul className="oss-list">
              {contributions.map((item) => (
                <li className="oss-item" key={item.project}>
                  <h3>{item.project}</h3>
                  <p>{item.summary}</p>
                  <p className="oss-links">
                    {item.links.map((link) => (
                      <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label}, ${item.project}`}>{link.label}</a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="featured-band section-space" aria-labelledby="orch-title">
          <div className="page-container featured-layout">
            <div className="featured-copy">
              <p className="section-kicker">Featured project</p>
              <h2 id="orch-title">Orch gives your work a place to land.</h2>
              <p>
                Your Downloads folder should not decide how chaotic your week feels. Orch helps keep coursework, deadlines, revision, and project files in places you can find again.
              </p>
              <p>
                If it is unsure where a file belongs, it asks. Every move can be checked or undone.
              </p>
              <div className="featured-actions">
                <a className="text-link" href="https://orch.spriteteam.com">Open Orch</a>
                <a className="text-link" href="https://github.com/iranziresponse/file-organizer">View its source</a>
              </div>
            </div>
            <div className="orch-gallery">
              <a className="orch-screen orch-screen-main" href="https://orch.spriteteam.com/screenshots.html" aria-label="View Orch screenshots">
                <Image
                  src="/images/orch-study-home.webp"
                  alt="Orch study dashboard showing a focus timer, review queue, and activity feed"
                  fill
                  sizes="(max-width: 760px) 92vw, 55vw"
                />
              </a>
              <a className="orch-screen orch-screen-secondary" href="https://orch.spriteteam.com/screenshots.html" aria-label="See Orch Project Studio">
                <Image
                  src="/images/orch-project-studio.webp"
                  alt="Orch Project Studio showing engineering projects by status"
                  fill
                  sizes="(max-width: 760px) 72vw, 25vw"
                />
                <span className="image-caption">Project Studio</span>
              </a>
            </div>
          </div>
        </section>

        <section className="about-band section-space" id="about" aria-labelledby="about-title">
          <div className="page-container about-layout">
            <h2 id="about-title">I like software that handles the messy parts.</h2>
            <figure className="about-portrait">
              <div className="about-portrait__frame">
                <Image
                  src="/images/response-closeup.webp"
                  alt="Close-up portrait of Response Iranzi in a dark suit"
                  fill
                  sizes="(max-width: 760px) 82vw, (max-width: 960px) 42vw, 280px"
                  className="about-portrait__image"
                />
              </div>
              <figcaption>
                <span>Response Iranzi</span>
                <span>Makerere University · Kampala</span>
              </figcaption>
            </figure>
            <div className="about-copy">
              <p>
                I study software engineering at Makerere University. Most of the work here is personal projects: things I have built to explore problems I care about, not client case studies.
              </p>
              <p>
                Nuru extracts document data for human review and reports its limits on real receipts. Orch organizes files while making moves easy to inspect and undo. Both start from the same question: what should software do when it is unsure?
              </p>
              <p>
                I work mostly in Python, TypeScript and JavaScript, with SQLite, Docker and GitHub Actions. I write tests and short decision notes so someone else can pick the work up without a call.
              </p>
              <p>
                I am especially interested in practical AI, student tools, and software built for East African users. The demos and public repositories are here so you can inspect the work directly.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-band" id="contact" aria-labelledby="contact-title">
          <div className="page-container contact-layout">
            <div>
              <p className="contact-kicker">Contact</p>
              <h2 id="contact-title">Have a project, role or question?</h2>
              <p className="contact-note">
                Open to remote full-stack and backend roles, contracts and internships. I work in UTC+3, which overlaps well with UK and EU hours.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-inverse" href="mailto:iranziresponse@gmail.com">Email me</a>
              <a className="button button-inverse" href="/Response-Iranzi-CV.pdf" download>Download CV</a>
              <a className="button button-inverse" href="https://www.linkedin.com/in/response-iranzi-428136382">Message me on LinkedIn</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-container footer-layout">
          <a className="footer-name" href="#top">Response Iranzi</a>
          <p>Studying software engineering at Makerere University, Kampala.</p>
          <div className="footer-links">
            <a href="https://github.com/iranziresponse">GitHub</a>
            <a href="https://www.linkedin.com/in/response-iranzi-428136382">LinkedIn</a>
            <a className="footer-social-link" href="https://x.com/responseiranzi" aria-label="X profile (@responseiranzi)">
              <svg className="footer-social-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19 9.46 12.504h-7.406l-5.8-7.584-6.636 7.584h-3.68l8.6-9.83L.319 1.153h7.594l5.243 6.93 6.064-6.93zm-1.29 19.49h2.039L6.486 3.24H4.298l13.313 17.403z" />
              </svg>
              <span>X</span>
            </a>
            <a href="https://orch.spriteteam.com">Orch</a>
          </div>
        </div>
      </footer>
    </>
  );
}
