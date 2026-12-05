import { useState } from "react";
import { formatDate, languageClass, languageLabel, timeAgo } from "../utils/format";

const SUGGESTIONS = ["octocat", "gaearon", "sindresorhus", "mrabubakrkamolov"];

export default function Explorer() {
  const [input, setInput] = useState("");
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState("All");

  const runSearch = async (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setUsername(trimmed);
    setSearched(true);
    setLoading(true);
    setError(null);
    setRepos([]);
    setFilter("All");

    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(trimmed)}/repos?sort=updated&per_page=10`,
        { headers: { Accept: "application/vnd.github+json" } },
      );

      if (res.status === 404) {
        const err = new Error(`User "${trimmed}" was not found on GitHub.`);
        err.status = 404;
        throw err;
      }
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status} ${res.statusText}`.trim());
        err.status = res.status;
        throw err;
      }

      const data = await res.json();
      setRepos(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    runSearch(input);
  };

  const languages = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = filter === "All" ? repos : repos.filter((r) => r.language === filter);

  return (
    <section className="page-section">
      <div className="section-container">
        <div className="page-head">
          <div>
            <p className="kicker">Week 14 · Practice Challenge</p>
            <h1>GitHub Repository Explorer.</h1>
            <p className="page-head-sub">
              Type a GitHub username to see their 10 most recently updated public
              repositories. Handles loading, 404s and rate limits.
            </p>
          </div>
        </div>

        <form className="explorer-form" onSubmit={onSubmit}>
          <label className="explorer-label" htmlFor="gh-username">
            GitHub username
          </label>
          <div className="explorer-row">
            <span className="explorer-at" aria-hidden="true">@</span>
            <input
              id="gh-username"
              className="explorer-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="octocat"
              autoComplete="off"
              spellCheck="false"
            />
            <button type="submit" className="primary-button explorer-submit" disabled={loading || !input.trim()}>
              {loading ? "Searching…" : "Search"}
            </button>
          </div>
          <div className="explorer-suggestions">
            <span>Try:</span>
            {SUGGESTIONS.map((name) => (
              <button
                key={name}
                type="button"
                className="suggestion-chip"
                onClick={() => { setInput(name); runSearch(name); }}
              >
                {name}
              </button>
            ))}
          </div>
        </form>

        {loading ? (
          <div className="state-box loading-box" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <p>Loading repositories for @{username}…</p>
          </div>
        ) : null}

        {error && !loading ? (
          <div className="state-box error-box" role="alert">
            <p className="state-kicker">{error.status === 404 ? "User not found" : "Request failed"}</p>
            <h2>{error.status === 404 ? "No GitHub user with that name." : "Could not load repositories."}</h2>
            <p className="state-message">{error.message}</p>
            {error.status === 404 ? (
              <p className="state-note">Check the spelling and try again. GitHub usernames are case-insensitive.</p>
            ) : null}
            {error.status === 403 || error.status === 429 ? (
              <p className="state-note">GitHub&apos;s public rate limit was hit. Wait a few minutes, then try again.</p>
            ) : null}
          </div>
        ) : null}

        {!loading && !error && searched ? (
          <>
            <div className="explorer-result-head">
              <div>
                <p className="kicker">Results</p>
                <h2 className="explorer-username">
                  @{username}{" "}
                  <a
                    className="explorer-profile-link"
                    href={`https://github.com/${encodeURIComponent(username)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View profile ↗
                  </a>
                </h2>
              </div>
              {repos.length > 0 ? (
                <div className="filter-row" role="group" aria-label="Filter by language">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      className={filter === lang ? "filter-button is-active" : "filter-button"}
                      aria-pressed={filter === lang}
                      onClick={() => setFilter(lang)}
                    >
                      {lang}
                      <span className="filter-count">
                        {lang === "All" ? repos.length : repos.filter((r) => r.language === lang).length}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {repos.length === 0 ? (
              <div className="empty-box">
                <p className="state-kicker">No repositories</p>
                <h2>@{username} has no public repositories.</h2>
                <p>This user exists, but they haven&apos;t published any public repos yet.</p>
              </div>
            ) : (
              <>
                <div className="results-row">
                  <p>
                    Showing <strong>{shown.length}</strong> of <strong>{repos.length}</strong> recently updated repositories
                  </p>
                  <span>sorted by last updated</span>
                </div>
                <div className="repo-grid">
                  {shown.map((repo, index) => (
                    <article className="repo-card" key={repo.id} style={{ animationDelay: `${index * 45}ms` }}>
                      <div className="repo-card-top">
                        <span className="repo-index">{String(index + 1).padStart(2, "0")}</span>
                        <span className={`lang-badge ${languageClass(repo.language)}`}>
                          {languageLabel(repo.language)}
                        </span>
                      </div>

                      <h3>
                        <a href={repo.html_url} target="_blank" rel="noreferrer" className="repo-title">
                          {repo.name}
                        </a>
                      </h3>

                      <p className="repo-desc">
                        {repo.description?.trim() || "No description provided."}
                      </p>

                      <div className="repo-meta">
                        <span><strong>{repo.stargazers_count}</strong> stars</span>
                        <span><strong>{repo.forks_count}</strong> forks</span>
                        <span>updated {timeAgo(repo.updated_at)}</span>
                        <span>{formatDate(repo.updated_at)}</span>
                      </div>

                      <div className="repo-links">
                        <a href={repo.html_url} target="_blank" rel="noreferrer" className="details-link">
                          Open on GitHub ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </>
        ) : null}

        {!searched && !loading ? (
          <div className="empty-box explorer-empty">
            <p className="state-kicker">Ready</p>
            <h2>Search for a username.</h2>
            <p>Enter any GitHub username to load their 10 most recently updated public repositories.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
