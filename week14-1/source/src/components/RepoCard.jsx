import { Link } from "react-router-dom";
import {
  displayDescription,
  languageClass,
  languageLabel,
  timeAgo,
} from "../utils/format";

function RepoCard({ repo, index }) {
  const topics = Array.isArray(repo.topics) ? repo.topics : [];

  return (
    <article className="repo-card" style={{ animationDelay: `${index * 45}ms` }}>
      <div className="repo-card-top">
        <span className="repo-index">{String(index + 1).padStart(2, "0")}</span>
        <span className={`lang-badge ${languageClass(repo.language)}`}>
          {languageLabel(repo.language)}
        </span>
      </div>

      <h3>
        <Link to={`/projects/${repo.name}`} className="repo-title">
          {repo.name}
        </Link>
      </h3>

      <p className="repo-desc">{displayDescription(repo.description)}</p>

      {topics.length > 0 ? (
        <div className="topic-list">
          {topics.slice(0, 5).map((topic) => (
            <span className="topic" key={topic}>
              {topic}
            </span>
          ))}
        </div>
      ) : null}

      <div className="repo-meta">
        <span>
          <strong>{repo.stargazers_count}</strong> stars
        </span>
        <span>
          <strong>{repo.forks_count}</strong> forks
        </span>
        <span>updated {timeAgo(repo.updated_at)}</span>
      </div>

      <div className="repo-links">
        <Link to={`/projects/${repo.name}`} className="details-link">
          Details →
        </Link>

        <a href={repo.html_url} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>

        {repo.homepage ? (
          <a href={repo.homepage} target="_blank" rel="noreferrer">
            Live ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default RepoCard;
