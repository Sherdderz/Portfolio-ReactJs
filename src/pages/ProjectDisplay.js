import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowBackIcon, CheckCircleIcon, GithubIcon } from "../components/Icons";
import { getProjectById } from "../helpers/ProjectList";
import { PROFILE } from "../helpers/profile";
import "../styles/ProjectDisplay.css";

function ProjectDisplay() {
  const { id } = useParams();
  const project = getProjectById(id);

  if (!project) {
    return (
      <main className="page project-not-found">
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

  const { name, image, category, company, period, odoo, skills = [], summary, highlights = [] } =
    project;

  return (
    <main className="page project rise">
      <Link className="back-link" to="/projects">
        <ArrowBackIcon size={17} /> All projects
      </Link>

      <header className="project-header">
        <span className="eyebrow">{category}</span>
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
        <img className="project-image" src={image} alt={name} />
      ) : (
        <div className="project-image project-image-placeholder">
          <span>Screenshot coming soon</span>
        </div>
      )}

      <div className="project-layout">
        <section className="project-highlights">
          <h2>What I built</h2>
          <ul>
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircleIcon size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="project-meta card">
          <h3>Project info</h3>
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
                <dt>Odoo version</dt>
                <dd>{odoo}</dd>
              </div>
            )}
            <div>
              <dt>Category</dt>
              <dd>{category}</dd>
            </div>
          </dl>

          <a
            className="btn btn-ghost project-github"
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon size={18} /> GitHub
          </a>
        </aside>
      </div>
    </main>
  );
}

export default ProjectDisplay;
