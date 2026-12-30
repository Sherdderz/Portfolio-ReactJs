import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  LinkedInIcon,
  EmailIcon,
  GithubIcon,
  ArrowForwardIcon,
  PlaceIcon,
  DownloadIcon,
  CheckCircleIcon,
} from "../components/Icons";
import { PROFILE, STATS, SKILL_GROUPS, ODOO_VERSIONS } from "../helpers/profile";
import { ProjectList } from "../helpers/ProjectList";
import ProjectItem from "../components/ProjectItem";
import "../styles/Home.css";

const featured = ProjectList.filter((project) => project.featured).slice(0, 6);

const HERO_HIGHLIGHTS = [
  {
    title: "Enterprise ERP",
    detail: "Odoo 12–20, WMS & SAP Integration",
  },
  {
    title: "Mobile & Web Apps",
    detail: "Flutter Mobile, Web PWA & Live Tools",
  },
  {
    title: "AI & Infrastructure",
    detail: "Local AI (Ollama) & VPS Operations",
  },
];

function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleStageMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -(py * 12), y: px * 14 });
  };

  const handleStageLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <main id="main-content" className="page home">
      {/* Hero ------------------------------------------------------------ */}
      <section className="hero rise">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" /> Open to new opportunities
          </span>
          <h1>
            Hi, I&apos;m <span className="hero-name">{PROFILE.name}</span>
          </h1>
          <h2 className="hero-role">{PROFILE.role}</h2>
          <p className="hero-objective">{PROFILE.objective}</p>

          <div className="hero-meta">
            <span className="tag">
              <PlaceIcon size={14} style={{ marginRight: 6 }} />
              {PROFILE.location}
            </span>
            <span className="tag tag-accent">Odoo 12 – 20 Specialist</span>
            <span className="tag">ERP · Mobile · AI Tools</span>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projects">
              View My Work <ArrowForwardIcon size={17} />
            </Link>
            <a
              className="btn btn-ghost"
              href={PROFILE.cv}
              target="_blank"
              rel="noopener noreferrer"
              download="CV-Muhammad-Rizky-Gaez.pdf"
            >
              <DownloadIcon size={17} /> Download CV
            </a>
            <a className="btn btn-ghost" href={`mailto:${PROFILE.email}`}>
              Contact Me
            </a>
          </div>

          <div className="hero-social">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <EmailIcon />
            </a>
          </div>
        </div>

        <aside
          className="hero-3d-stage"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          aria-label="Executive profile highlights"
        >
          <div
            className="hero-3d-scene"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <div className="hero-3d-backplate" aria-hidden="true" />

            <div className="hero-3d-card card">
              {PROFILE.heroImage ? (
                <figure className="hero-photo">
                  <img src={PROFILE.heroImage} alt={PROFILE.name} />
                </figure>
              ) : (
                <div className="hero-snapshot-head">
                  <div className="hero-avatar" aria-hidden="true">
                    MRG
                  </div>
                  <div className="hero-snapshot-info">
                    <strong>{PROFILE.name}</strong>
                    <span>Odoo Developer · PT. Central Proteina Prima Tbk</span>
                  </div>
                  <span className="hero-available">Available</span>
                </div>
              )}

              <ul className="hero-highlights">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item.title}>
                    <span className="highlight-icon" aria-hidden="true">
                      <CheckCircleIcon size={17} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-float-badge hero-float-top" aria-hidden="true">
              <strong>3+ Years</strong>
              <span>ERP Delivery</span>
            </div>

            <div className="hero-float-badge hero-float-bottom" aria-hidden="true">
              <strong>Odoo 12 – 20</strong>
              <span>6 Versions</span>
            </div>
          </div>
        </aside>
      </section>

      {/* Stats ------------------------------------------------------------ */}
      <section className="stats" aria-label="Key metrics">
        {STATS.map((stat) => (
          <div className="stat card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Featured projects ------------------------------------------------ */}
      <section className="featured-section">
        <div className="section-heading">
          <span className="eyebrow">Selected work</span>
          <h2>Featured projects</h2>
          <p>
            Business ERP platforms, live self-hosted web apps, and practical AI
            &amp; infrastructure solutions.
          </p>
        </div>

        <div className="featured-grid">
          {featured.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>

        <Link className="btn btn-ghost featured-cta" to="/projects">
          See all {ProjectList.length} projects <ArrowForwardIcon size={17} />
        </Link>
      </section>

      {/* Odoo track record ------------------------------------------------ */}
      <section className="odoo-section">
        <div className="section-heading">
          <span className="eyebrow">Odoo track record</span>
          <h2>Versions delivered across companies</h2>
          <p>
            Consistent delivery from Odoo 12 Community to Odoo 19 on Odoo.sh and
            Odoo 20 HRIS with Flutter mobile &amp; Web PWA.
          </p>
        </div>

        <div className="odoo-grid">
          {ODOO_VERSIONS.map((item) => (
            <article
              className="odoo-card card"
              key={`${item.version}-${item.company}`}
            >
              <span className="tag tag-accent odoo-pill">{item.version}</span>
              <h3>{item.edition}</h3>
              <p>{item.company}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Skills ----------------------------------------------------------- */}
      <section className="skills-section">
        <div className="section-heading">
          <span className="eyebrow">What I bring</span>
          <h2>Capabilities &amp; expertise</h2>
          <p>
            The business processes, platforms, and technologies behind the
            systems I deliver for teams.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article className="skill-card card" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.body}</p>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
