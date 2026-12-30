import React from "react";
import { Link } from "react-router-dom";
import {
  LinkedInIcon,
  EmailIcon,
  GithubIcon,
  ArrowForwardIcon,
  PlaceIcon,
  DownloadIcon,
} from "../components/Icons";
import { PROFILE, STATS, SKILL_GROUPS, ODOO_VERSIONS } from "../helpers/profile";
import { ProjectList } from "../helpers/ProjectList";
import ProjectItem from "../components/ProjectItem";
import "../styles/Home.css";

const featured = ProjectList.filter((project) => project.featured).slice(0, 6);

function Home() {
  return (
    <main id="main-content" className="page home">
      {/* Hero ------------------------------------------------------------ */}
      <section className="hero rise">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" /> Open to opportunities
          </span>
          <h1>
            {PROFILE.name}
            <span className="hero-dot" aria-hidden="true">
              .
            </span>
          </h1>
          <h2 className="hero-role">{PROFILE.role}</h2>
          <p className="hero-objective">{PROFILE.objective}</p>

          <div className="hero-meta">
            <span className="tag">
              <PlaceIcon size={14} style={{ marginRight: 6 }} />
              {PROFILE.location}
            </span>
            <span className="tag tag-accent">Odoo 12 - 20</span>
            <span className="tag">Python · Flutter · Local AI</span>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projects">
              View projects <ArrowForwardIcon size={17} />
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
              Get in touch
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

        <aside className="hero-aside">
          {PROFILE.heroImage ? (
            <figure className="hero-media card">
              <img src={PROFILE.heroImage} alt={PROFILE.name} />
            </figure>
          ) : (
            <div className="hero-card card">
              <div className="hero-card-header">
                <span className="dots" aria-hidden="true">
                  <i /> <i /> <i />
                </span>
                <span>currently.py</span>
              </div>
              <div className="hero-card-body">
                <p className="mono">
                  <span className="k">role</span> ={" "}
                  <span className="s">"Odoo Developer"</span>
                  <br />
                  <span className="k">company</span> ={" "}
                  <span className="s">"PT. Central Proteina Prima Tbk"</span>
                  <br />
                  <span className="k">odoo_range</span> ={" "}
                  <span className="s">"12 - 20"</span>
                  <br />
                  <span className="k">focus</span> = [
                  <br />
                  &nbsp;&nbsp;<span className="s">"WMS + SAP Integration"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="s">"HRIS Flutter Mobile + PWA"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="s">"PDFReeditor &amp; Debt Book"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="s">"Local AI (Ollama) &amp; VPS (Hermes AI)"</span>,
                  <br />
                  ]
                </p>
              </div>
            </div>
          )}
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
            ERP platforms, live self-hosted web tools, and local AI &amp;
            infrastructure work.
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

      {/* Odoo versions ---------------------------------------------------- */}
      <section className="odoo-section">
        <div className="section-heading">
          <span className="eyebrow">Odoo track record</span>
          <h2>Versions I have shipped on</h2>
          <p>
            From Odoo 12 Community during my internship to Odoo 19 on Odoo.sh and
            Odoo 20 HRIS with Flutter mobile &amp; Web PWA.
          </p>
        </div>

        <div className="odoo-ledger card">
          {ODOO_VERSIONS.map((item) => (
            <div className="odoo-row" key={`${item.version}-${item.company}`}>
              <strong>{item.version}</strong>
              <span className="odoo-edition">{item.edition}</span>
              <span className="odoo-company">{item.company}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills ----------------------------------------------------------- */}
      <section className="skills-section">
        <div className="section-heading">
          <span className="eyebrow">Capabilities</span>
          <h2>Skills &amp; stack</h2>
          <p>
            The tools behind the ERP systems, integrations, mobile/PWA apps, and
            self-hosted AI workflows I build.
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
