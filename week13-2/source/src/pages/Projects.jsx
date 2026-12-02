import { useState } from "react";
import { Link } from "react-router-dom";
import { filters, projects } from "../data";

function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-heading projects-heading">
          <span className="section-number">03</span>

          <div>
            <p>SELECTED WORK</p>
            <h2>Things I've built.</h2>
          </div>

          <div className="filter-buttons">
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "active-filter" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <article className="project-item" key={project.id}>
              <div className="project-index">
                0{index + 1}
              </div>

              <div className="project-info">
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <h3>
                  <Link
                    to={`/projects/${project.id}`}
                    className="project-title-link"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p>{project.description}</p>
              </div>

              <div className="project-links">
                <Link
                  to={`/projects/${project.id}`}
                  className="details-link"
                >
                  Details →
                </Link>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
