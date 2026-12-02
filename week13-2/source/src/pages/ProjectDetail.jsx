import { Link, useNavigate, useParams } from "react-router-dom";
import { projects } from "../data";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="project-detail-section">
        <div className="section-container">
          <p className="detail-category">PROJECT NOT FOUND</p>
          <h1>That project does not exist.</h1>
          <p className="detail-missing-text">
            The project you are looking for may have been moved or
            removed.
          </p>

          <Link to="/projects" className="primary-button">
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail-section">
      <div className="section-container">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <header className="detail-header">
          <p className="detail-category">
            {project.category} / {project.year}
          </p>

          <h1>{project.title}</h1>

          <p>{project.longDescription}</p>
        </header>

        <div className="detail-grid">
          <div className="detail-main">
            <h2>Overview</h2>
            <p>{project.description}</p>

            <h2>Highlights</h2>
            <ul className="detail-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <aside className="detail-meta">
            <div>
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>

            <div>
              <span>Year</span>
              <strong>{project.year}</strong>
            </div>

            <div>
              <span>Technology</span>
              <div className="project-tech detail-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="detail-links">
              <span>Links</span>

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
                Live Site ↗
              </a>
            </div>
          </aside>
        </div>

        <Link to="/projects" className="detail-back-link">
          ← All projects
        </Link>
      </div>
    </section>
  );
}

export default ProjectDetail;
