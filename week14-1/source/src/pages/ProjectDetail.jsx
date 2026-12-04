import { Link, useNavigate, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import useFetch from "../hooks/useFetch";
import { commitsUrl, repoUrl } from "../config";
import {
  displayDescription,
  firstLine,
  formatDate,
  languageClass,
  languageLabel,
  shortSha,
  timeAgo,
} from "../utils/format";

function ProjectDetail() {
  const { name } = useParams();
  const navigate = useNavigate();

  const repo = useFetch(repoUrl(name));
  const commits = useFetch(commitsUrl(name));

  if (repo.loading) {
    return (
      <section className="page-section">
        <div className="section-container">
          <Loading label={`Loading ${name} from GitHub…`} />
        </div>
      </section>
    );
  }

  if (repo.error) {
    return (
      <section className="page-section">
        <div className="section-container">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <ErrorMessage
            error={repo.error}
            onRetry={repo.reload}
            title={`Could not load “${name}”.`}
          />

          <div className="detail-fallback">
            <Link to="/projects" className="ghost-button">
              ← All projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!repo.data) {
    return null;
  }

  const data = repo.data;
  const topics = Array.isArray(data.topics) ? data.topics : [];
  const commitList = Array.isArray(commits.data) ? commits.data : [];

  const meta = [
    ["Language", languageLabel(data.language)],
    ["Stars", data.stargazers_count],
    ["Forks", data.forks_count],
    ["Watchers", data.watchers_count],
    ["Open issues", data.open_issues_count],
    ["Default branch", data.default_branch],
    ["Created", formatDate(data.created_at)],
    ["Last push", timeAgo(data.pushed_at)],
  ];

  return (
    <section className="page-section detail-page">
      <div className="section-container">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <header className="detail-head">
          <div className="detail-head-main">
            <p className="kicker">
              Repository ·{" "}
              <span className={`lang-text ${languageClass(data.language)}`}>
                {languageLabel(data.language)}
              </span>
            </p>

            <h1>{data.name}</h1>

            <p className="detail-desc">
              {displayDescription(data.description)}
            </p>

            {topics.length > 0 ? (
              <div className="topic-list detail-topics">
                {topics.map((topic) => (
                  <span className="topic" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="hero-actions">
              <a
                href={data.html_url}
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Open on GitHub ↗
              </a>

              {data.homepage ? (
                <a
                  href={data.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-button"
                >
                  Live demo ↗
                </a>
              ) : null}
            </div>
          </div>

          <aside className="detail-badge">
            <span className="repo-index">
              {String(data.id).slice(-2)}
            </span>
            <p>Repo ID</p>
            <strong>{data.id}</strong>
          </aside>
        </header>

        <div className="detail-grid">
          <div className="detail-panel">
            <h2>Recent commits</h2>
            <p className="panel-note">
              The last three commits, fetched from{" "}
              <code>/repos/{data.name}/commits?per_page=3</code>.
            </p>

            {commits.loading ? (
              <Loading label="Loading commits…" />
            ) : null}

            {commits.error && !commits.loading ? (
              <p className="panel-error">
                Could not load commits: {commits.error.message}
              </p>
            ) : null}

            {!commits.loading && !commits.error ? (
              <div className="commit-list">
                {commitList.map((commit) => (
                  <a
                    className="commit"
                    key={commit.sha}
                    href={commit.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <code>{shortSha(commit.sha)}</code>
                    <p>{firstLine(commit.commit?.message)}</p>
                    <div className="commit-meta">
                      <span>
                        {commit.commit?.author?.name || "Unknown author"}
                      </span>
                      <span>{formatDate(commit.commit?.author?.date)}</span>
                    </div>
                  </a>
                ))}

                {commitList.length === 0 ? (
                  <p className="panel-error">This repository has no commits.</p>
                ) : null}
              </div>
            ) : null}
          </div>

          <aside className="detail-panel">
            <h2>Repo facts</h2>

            <div className="meta-list">
              {meta.map(([label, value]) => (
                <div className="meta-row" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="detail-footer">
          <Link to="/projects" className="ghost-button">
            ← All projects
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;
