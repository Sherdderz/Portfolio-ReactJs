import React from "react";
import { Link } from "react-router-dom";
import { ArrowForwardIcon } from "./Icons";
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
  const { id, name, image, category, odoo, company, skills = [], summary } = project;

  return (
    <Link className="projectItem card" to={`/projects/${id}`}>
      <div className="projectItem-media">
        {image ? (
          <div className="bgImage" style={{ backgroundImage: `url(${image})` }} />
        ) : (
          <div className="bgPlaceholder" aria-hidden="true">
            <span>{initialsOf(name)}</span>
          </div>
        )}
        <span className="projectItem-category">{category}</span>
      </div>

      <div className="projectItem-body">
        <h3>{name}</h3>
        <span className="projectItem-company">{company}</span>
        <p>{summary}</p>

        <div className="projectItem-tags">
          {odoo && <span className="tag tag-accent">{odoo}</span>}
          {skills.slice(0, 3).map((skill) => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <span className="projectItem-cta">
          View details <ArrowForwardIcon size={16} />
        </span>
      </div>
    </Link>
  );
}

export default ProjectItem;
