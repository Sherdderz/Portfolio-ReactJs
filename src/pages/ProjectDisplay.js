import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowBackIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  GithubIcon,
} from "../components/Icons";
import { getProjectById } from "../helpers/ProjectList";
import { PROFILE } from "../helpers/profile";
import "../styles/ProjectDisplay.css";

const initialsOf = (name) =>
  name
    .split(" ")
    .filter((word) => /[a-zA-Z0-9]/.test(word[0] || ""))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const categoryKey = (category) => {
  switch (category) {
    case "Odoo / ERP":
      return "erp";
    case "AI & Automation":
      return "ai";
    case "Web":
      return "web";
    case "Mobile":
      return "mobile";
    default:
      return "other";
  }
};

function ProjectDisplay() {
  const { id } = useParams();
  const project = getProjectById(id);

  if (!project) {
    return (
      <main id="main-content" className="page project-not-found">
        <div className="section-heading">
          <span className="eyebrow">404</span>
          <h1>Project not found</h1>
          <p>The project you are looking for does not exist or has been renamed.</p>
        </div>
        <Link className="btn btn-primary" to="/projects">
          Back to projects
        </Link>
      </main>
    );
  }

  const {
    name,
    image,
    gallery = [],
    category,
    company,
    period,
    odoo,
    liveUrl,
    skills = [],
    summary,
    highlights = [],
  } = project;

  const catKey = categoryKey(category);

  return (
    <main id="main-content" className="page project rise">
      <Link className="back-link" to="/projects">
        <ArrowBackIcon size={17} /> All projects
      </Link>

      <header className="project-header">
        <div className="project-eyebrows">
          <span className="eyebrow">{category}</span>
          {liveUrl && <span className="tag-live">Live app</span>}
        </div>
        <h1>{name}</h1>
        <p className="project-summary">{summary}</p>

        <div className="project-tags">
          {odoo && <span className="tag tag-accent">{odoo}</span>}
          {skills.map((skill) => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </header>

      {image ? (
        <img
          className="project-image"
          src={image}
          alt={name}
          loading="lazy"
        />
      ) : (
        <div className="project-banner-3d card" data-cat={catKey}>
          <div className="banner-3d-copy">
            <div className="banner-spec">
              <span>{category}</span>
              <span>{period}</span>
              <span>{odoo || skills.slice(0, 2).join(" · ")}</span>
            </div>
            <p className="banner-note">
              Visual preview coming soon — drop in a screenshot anytime.
            </p>
          </div>

          <div className="banner-3d-stage" aria-hidden="true">
            <div className="banner-iso-stack">
              <div className="banner-iso-back" />
              <div className="banner-iso-mid">
                <div className="banner-iso-dots">
                  <i /> <i /> <i />
                </div>
                <div className="banner-iso-bars">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="banner-iso-front">{initialsOf(name)}</div>
            </div>
          </div>
        </div>
      )}

      <div className="project-layout">
        <div className="project-main">
          <section className="project-highlights card">
            <h2>Key Highlights &amp; Impact</h2>
            <ul>
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircleIcon size={19} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {Array.isArray(gallery) && gallery.length > 0 && (
            <section className="project-gallery">
              <h2>Screenshots</h2>
              <div className="gallery-grid">
                {gallery.map((item) => (
                  <figure className="gallery-item card" key={item.src}>
                    <img
                      src={item.src}
                      alt={item.alt || name}
                      loading="lazy"
                    />
                    {item.caption && <figcaption>{item.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="project-meta card">
          <h3>Project Overview</h3>
          <dl>
            <div>
              <dt>Organization</dt>
              <dd>{company}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{period}</dd>
            </div>
            {odoo && (
              <div>
                <dt>Platform / Version</dt>
                <dd>{odoo}</dd>
              </div>
            )}
            <div>
              <dt>Category</dt>
              <dd>{category}</dd>
            </div>
            {liveUrl && (
              <div>
                <dt>Live URL</dt>
                <dd className="project-live-url">
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    {liveUrl}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <div className="project-meta-actions">
            {liveUrl && (
              <a
                className="btn btn-primary"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open live app <ExternalLinkIcon size={16} />
              </a>
            )}
            <a
              className="btn btn-ghost"
              href={`${PROFILE.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={18} /> GitHub
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default ProjectDisplay;
