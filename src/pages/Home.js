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

const featured = ProjectList.filter((project) => project.featured).slice(0, 3);

function Home() {
  return (
    <main className="page home">
      {/* Hero ------------------------------------------------------------ */}
      <section className="hero rise">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" /> Open to opportunities
          </span>
          <h1>
            Hi, I am <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          <h2 className="hero-role">{PROFILE.role}</h2>
          <p className="hero-objective">{PROFILE.objective}</p>

          <div className="hero-meta">
            <span className="tag">
              <PlaceIcon size={15} style={{ marginRight: 6 }} />
              {PROFILE.location}
            </span>
            <span className="tag tag-accent">Odoo 12 - 19</span>
            <span className="tag">Python - PostgreSQL - Flutter</span>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projects">
              View my work <ArrowForwardIcon size={18} />
            </Link>
            <a
              className="btn btn-ghost"
              href={PROFILE.cv}
              target="_blank"
              rel="noreferrer"
              download="CV-Muhammad-Rizky-Gaez.pdf"
            >
              <DownloadIcon size={17} /> Download CV
            </a>
            <a className="btn btn-ghost" href={`mailto:${PROFILE.email}`}>
              Get in touch
            </a>
          </div>

          <div className="hero-social">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <EmailIcon />
            </a>
          </div>
        </div>

        <aside className="hero-card card">
          <div className="hero-card-header">
            <span className="dots">
              <i /> <i /> <i />
            </span>
            <span>currently.py</span>
          </div>
          <div className="hero-card-body">
            <p className="mono">
              <span className="k">role</span> = <span className="s">"Odoo Developer"</span>
              <br />
              <span className="k">company</span> ={" "}
              <span className="s">"PT. Central Proteina Prima Tbk"</span>
              <br />
              <span className="k">since</span> = <span className="s">"October 2025"</span>
              <br />
              <span className="k">focus</span> = [
              <br />
              &nbsp;&nbsp;<span className="s">"WMS + SAP Integration"</span>,
              <br />
              &nbsp;&nbsp;<span className="s">"Outsourcing &amp; Payroll ERP"</span>,
              <br />
              &nbsp;&nbsp;<span className="s">"Tagging &amp; Plan Maintenance"</span>,
              <br />
              ]
            </p>
          </div>
        </aside>
      </section>

      {/* Stats ------------------------------------------------------------ */}
      <section className="stats">
        {STATS.map((stat) => (
          <div className="stat card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Odoo versions ---------------------------------------------------- */}
      <section className="odoo-section">
        <div className="section-heading">
          <span className="eyebrow">Odoo track record</span>
          <h1>Versions I have shipped on</h1>
          <p>
            From Odoo 12 Community during my internship to Odoo 19 on Odoo.sh in
            production today, across Community, Enterprise, and hosted deployments.
          </p>
        </div>

        <div className="odoo-grid">
          {ODOO_VERSIONS.map((item) => (
            <div className="odoo-card card" key={`${item.version}-${item.company}`}>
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
          <span className="eyebrow">What I do</span>
          <h1>Skills &amp; expertise</h1>
          <p>
            The stack behind the ERP systems, integrations, and mobile apps I deliver.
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

      {/* Featured projects ------------------------------------------------ */}
      <section className="featured-section">
        <div className="section-heading">
          <span className="eyebrow">Selected work</span>
          <h1>Featured projects</h1>
          <p>A few systems that are running in production right now.</p>
        </div>

        <div className="featured-grid">
          {featured.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>

        <Link className="btn btn-ghost featured-cta" to="/projects">
          See all projects <ArrowForwardIcon size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
