import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import useFetch from "../hooks/useFetch";
import {
  GITHUB_PROFILE,
  GITHUB_USERNAME,
  PROFILE_URL,
  REPOS_URL,
} from "../config";

const exploreCards = [
  {
    to: "/projects",
    number: "01",
    title: "Projects",
    text: "Every public repo, pulled live from the GitHub API and filterable by language.",
  },
  {
    to: "/projects/portfolio",
    number: "02",
    title: "Repo Detail",
    text: "A data-driven page that reads the repo name from the URL and loads its last three commits.",
  },
  {
    to: "/about",
    number: "03",
    title: "About",
    text: "The GitHub profile endpoint: avatar, bio, followers and public repo count.",
  },
  {
    to: "/exercises",
    number: "04",
    title: "Exercises 1-4",
    text: "Study Guide practice: async effects, fetch on mount, JSON parsing and response inspection.",
  },
  {
    to: "/explorer",
    number: "05",
    title: "Repo Explorer",
    text: "Practice challenge: search any GitHub username and browse their latest repositories.",
  },
];

function Home() {
  const profile = useFetch(PROFILE_URL);
  const repos = useFetch(REPOS_URL);

  const repoList = Array.isArray(repos.data) ? repos.data : [];
  const totalStars = repoList.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0,
  );
  const languageCount = new Set(
    repoList.map((repo) => repo.language).filter(Boolean),
  ).size;

  const stats = [
    {
      label: "Public repos",
      value: profile.data ? profile.data.public_repos : "—",
      detail: "read from /users/:username",
    },
    {
      label: "Followers",
      value: profile.data ? profile.data.followers : "—",
      detail: "the profile endpoint",
    },
    {
      label: "Total stars",
      value: repos.data ? totalStars : "—",
      detail: "summed across the repo list",
    },
    {
      label: "Languages",
      value: repos.data ? languageCount : "—",
      detail: "distinct values of repo.language",
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="section-container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Week 14 · API Integration</p>

            <h1>
              Friendly neighborhood <span>developer.</span>
            </h1>

            <p className="hero-sub">
              This portfolio swings straight from the GitHub REST API. A
              custom <code>useFetch</code> hook handles loading, errors and
              cleanup while React Router turns URL parameters into real repo
              pages.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="primary-button">
                Browse Projects
              </Link>

              <Link to="/about" className="ghost-button">
                About Me
              </Link>
            </div>

            <p className="hero-note">
              Live data from{" "}
              <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
                @{GITHUB_USERNAME}
              </a>{" "}
              · no hardcoded project list
            </p>
          </div>

          <aside className="hero-card">
            <div className="web-corner" aria-hidden="true" />
            <p className="hero-card-kicker">GitHub signal</p>

            {profile.loading ? (
              <p className="hero-card-muted">
                Connecting to api.github.com…
              </p>
            ) : null}

            {profile.error ? (
              <p className="hero-card-muted">
                The profile request failed. The Projects page can still try
                again.
              </p>
            ) : null}

            {profile.data ? (
              <>
                <div className="hero-identity">
                  <img
                    className="hero-avatar"
                    src={profile.data.avatar_url}
                    alt={`${profile.data.login} avatar`}
                  />

                  <div>
                    <h2>{profile.data.name || profile.data.login}</h2>
                    <a
                      href={profile.data.html_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      @{profile.data.login} ↗
                    </a>
                  </div>
                </div>

                <p className="hero-card-bio">
                  {profile.data.bio ||
                    "No bio on GitHub yet — but the repositories tell the story."}
                </p>

                <div className="hero-mini-stats">
                  <div>
                    <strong>{profile.data.public_repos}</strong>
                    <span>Repos</span>
                  </div>
                  <div>
                    <strong>{profile.data.followers}</strong>
                    <span>Followers</span>
                  </div>
                  <div>
                    <strong>{repos.data ? totalStars : "—"}</strong>
                    <span>Stars</span>
                  </div>
                </div>
              </>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="stats-section">
        <div className="section-container">
          <div className="stats-head">
            <p className="kicker">At a glance</p>
            <span>Fetched live · not cached</span>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <article className="stat-tile" key={stat.label}>
                <strong>{stat.value}</strong>
                <h2>{stat.label}</h2>
                <p>{stat.detail}</p>
              </article>
            ))}
          </div>

          {repos.error ? (
            <div className="inline-error">
              <ErrorMessage
                error={repos.error}
                onRetry={repos.reload}
                title="The repo list did not load."
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="page-section explore-section">
        <div className="section-container">
          <div className="page-head">
            <div>
              <p className="kicker">The route map</p>
              <h1>Three ways into the data.</h1>
            </div>
            <p className="page-head-note">
              Every screen uses the same hook and the same API conventions.
            </p>
          </div>

          <div className="explore-grid">
            {exploreCards.map((card) => (
              <Link to={card.to} className="explore-card" key={card.to}>
                <span className="explore-number">{card.number}</span>
                <h2>{card.title}</h2>
                <p>{card.text}</p>
                <span className="explore-arrow">Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
