import { useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import RepoCard from "../components/RepoCard";
import useFetch from "../hooks/useFetch";
import { GITHUB_USERNAME, LANGUAGES, REPOS_URL } from "../config";

function Projects() {
  const { data, loading, error, reload } = useFetch(REPOS_URL);
  const [filter, setFilter] = useState("All");

  const repos = Array.isArray(data) ? data : [];

  const countFor = (language) =>
    language === "All"
      ? repos.length
      : repos.filter((repo) => repo.language === language).length;

  const filteredRepos =
    filter === "All"
      ? repos
      : repos.filter((repo) => repo.language === filter);

  return (
    <section className="page-section">
      <div className="section-container">
        <div className="page-head">
          <div>
            <p className="kicker">Live from GitHub</p>
            <h1>My repositories.</h1>
            <p className="page-head-sub">
              Fetched from{" "}
              <code>/users/{GITHUB_USERNAME}/repos</code> with{" "}
              <code>useFetch</code>. Pick a language to filter the list.
            </p>
          </div>

          <div className="filter-row" role="group" aria-label="Filter by language">
            {LANGUAGES.map((language) => (
              <button
                key={language}
                type="button"
                className={
                  filter === language ? "filter-button is-active" : "filter-button"
                }
                aria-pressed={filter === language}
                onClick={() => setFilter(language)}
              >
                {language}
                <span className="filter-count">{countFor(language)}</span>
              </button>
            ))}
          </div>
        </div>

        {loading ? <Loading label="Loading repositories from GitHub…" /> : null}

        {error && !loading ? (
          <ErrorMessage
            error={error}
            onRetry={reload}
            title="The repository list did not load."
          />
        ) : null}

        {!loading && !error ? (
          <>
            <div className="results-row">
              <p>
                Showing <strong>{filteredRepos.length}</strong>{" "}
                {filter === "All" ? "repositories" : `${filter} repositories`}
              </p>
              <span>Sorted by last updated</span>
            </div>

            {filteredRepos.length > 0 ? (
              <div className="repo-grid">
                {filteredRepos.map((repo, index) => (
                  <RepoCard key={repo.id} repo={repo} index={index} />
                ))}
              </div>
            ) : (
              <div className="empty-box">
                <p className="state-kicker">No signal</p>
                <h2>No {filter} repositories yet.</h2>
                <p>
                  Try another language, or open the full list to see everything
                  on the account.
                </p>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setFilter("All")}
                >
                  Show all repos
                </button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </section>
  );
}

export default Projects;
