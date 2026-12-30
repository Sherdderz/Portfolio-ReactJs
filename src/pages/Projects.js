import React, { useDeferredValue, useMemo, useState } from "react";
import { SearchIcon } from "../components/Icons";
import ProjectItem from "../components/ProjectItem";
import { ProjectList, CATEGORIES } from "../helpers/ProjectList";
import "../styles/Projects.css";

function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const categoryCounts = useMemo(() => {
    const counts = { All: ProjectList.length };
    ProjectList.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });
    return counts;
  }, []);

  const visibleProjects = useMemo(() => {
    const keyword = deferredQuery.trim().toLowerCase();

    return ProjectList.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      if (!matchesCategory) return false;
      if (!keyword) return true;

      const haystack = [
        project.name,
        project.company,
        project.summary,
        project.odoo,
        project.category,
        ...(project.skills || []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(keyword);
    });
  }, [category, deferredQuery]);

  return (
    <main id="main-content" className="page projects">
      <div className="section-heading rise">
        <span className="eyebrow">Catalogue</span>
        <h1>Projects</h1>
        <p>
          ERP platforms, live self-hosted web apps, local AI workflows, reverse
          engineering tools, and earlier coursework. Filter by category or search
          by stack.
        </p>
      </div>

      <div className="projects-toolbar">
        <div
          className="filter-chips"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={`chip ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              <span>{item}</span>
              <span className="chip-count">{categoryCounts[item] || 0}</span>
            </button>
          ))}
        </div>

        <label className="search-box">
          <SearchIcon size={18} />
          <input
            type="search"
            value={query}
            placeholder="Search project or technology..."
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search projects"
          />
        </label>
      </div>

      <p className="results-count" aria-live="polite">
        {visibleProjects.length} project{visibleProjects.length === 1 ? "" : "s"}{" "}
        shown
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
