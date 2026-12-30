import React from "react";
import { Link } from "react-router-dom";
import { ArrowForwardIcon, ExternalLinkIcon } from "./Icons";
import "../styles/ProjectItem.css";

// Inisial dipakai sebagai placeholder saat project belum punya gambar.
const initialsOf = (name) =>
  name
    .split(" ")
    .filter((word) => /[a-zA-Z0-9]/.test(word[0] || ""))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

function ProjectItem({ project }) {
  const {
    id,
    name,
    image,
    category,
    odoo,
    company,
    period,
    liveUrl,
    skills = [],
    summary,
  } = project;

  return (
    <article className="projectItem card">
      <Link
        className="projectItem-media"
        to={`/projects/${id}`}
        aria-label={`View details for ${name}`}
      >
        {image ? (
          <img className="bgImage" src={image} alt={name} loading="lazy" />
        ) : (
          <div className="bgPlaceholder" aria-hidden="true">
            <span>{initialsOf(name)}</span>
          </div>
        )}
        <div className="projectItem-badges">
          <span className="projectItem-category">{category}</span>
          {liveUrl && <span className="projectItem-live-badge">Live</span>}
        </div>
      </Link>

      <div className="projectItem-body">
        <div className="projectItem-meta">
          <span className="projectItem-company">{company}</span>
          {period && <span className="projectItem-period">{period}</span>}
        </div>

        <h3>
          <Link to={`/projects/${id}`}>{name}</Link>
        </h3>

        <p>{summary}</p>

        <div className="projectItem-tags">
          {odoo && <span className="tag tag-accent">{odoo}</span>}
          {skills.slice(0, 3).map((skill) => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <div className="projectItem-actions">
          <Link className="projectItem-cta" to={`/projects/${id}`}>
            Details <ArrowForwardIcon size={15} />
          </Link>
          {liveUrl && (
            <a
              className="projectItem-live"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live app <ExternalLinkIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectItem;
