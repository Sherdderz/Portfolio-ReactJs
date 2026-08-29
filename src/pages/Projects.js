import React, { useMemo, useState } from "react";
import { SearchIcon } from "../components/Icons";
import ProjectItem from "../components/ProjectItem";
import { ProjectList, CATEGORIES } from "../helpers/ProjectList";
import "../styles/Projects.css";

function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return ProjectList.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      if (!matchesCategory) return false;
      if (!keyword) return true;

      const haystack = [
        project.name,
        project.company,
        project.summary,
        project.odoo,
        ...(project.skills || []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(keyword);
    });
  }, [category, query]);

  return (
    <main className="page projects">
      <div className="section-heading rise">
        <span className="eyebrow">Portfolio</span>
        <h1>Projects</h1>
        <p>
          ERP modules, integrations, and apps I have built - from production Odoo
          systems to earlier college and personal work. Filter by category or search
          by technology.
        </p>
      </div>

      <div className="projects-toolbar">
        <div className="filter-chips" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className={`chip ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="search-box">
          <SearchIcon size={19} />
          <input
            type="search"
            value={query}
            placeholder="Search project or technology..."
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search projects"
          />
        </label>
      </div>

      <p className="results-count">
        {visibleProjects.length} project{visibleProjects.length === 1 ? "" : "s"} found
      </p>

      {visibleProjects.length > 0 ? (
        <div className="projectList">
          {visibleProjects.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <h3>No project matches that search</h3>
          <p>Try another keyword, or reset the filter to all categories.</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </main>
  );
}

export default Projects;
