import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import useFetch from "../hooks/useFetch";
import { PROFILE_URL } from "../config";
import { formatDate } from "../utils/format";

function normalizeUrl(value) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function About() {
  const { data: profile, loading, error, reload } = useFetch(PROFILE_URL);

  if (loading) {
    return (
      <section className="page-section">
        <div className="section-container">
          <Loading label="Loading the GitHub profile…" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-section">
        <div className="section-container">
          <ErrorMessage
            error={error}
            onRetry={reload}
            title="The profile did not load."
          />
        </div>
      </section>
    );
  }

  if (!profile) return null;

  const stats = [
    ["Followers", profile.followers],
    ["Following", profile.following],
    ["Public repos", profile.public_repos],
    ["Public gists", profile.public_gists],
  ];

  const facts = [
    ["Location", profile.location || "Not shared"],
    ["Company", profile.company || "Not shared"],
    ["Joined", formatDate(profile.created_at)],
    ["Twitter", profile.twitter_username ? `@${profile.twitter_username}` : "Not linked"],
  ];

  return (
    <section className="page-section">
      <div className="section-container">
        <div className="page-head">
          <div>
            <p className="kicker">GitHub profile</p>
            <h1>Behind the mask.</h1>
            <p className="page-head-sub">
              Loaded from <code>/users/{profile.login}</code> with the same
              three-state <code>useFetch</code> hook as every other page.
            </p>
          </div>

          <a
            href={profile.html_url}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            View on GitHub ↗
          </a>
        </div>

        <article className="profile-card">
          <div className="web-corner" aria-hidden="true" />

          <img
            className="profile-avatar"
            src={profile.avatar_url}
            alt={`${profile.login} avatar`}
          />

          <div className="profile-body">
            <p className="profile-kicker">
              {profile.hireable ? "Open to work" : "Developer profile"}
            </p>

            <h2 className="profile-name">
              {profile.name || profile.login}
            </h2>

            <a
              className="profile-login"
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
            >
              @{profile.login} ↗
            </a>

            <p className="profile-bio">
              {profile.bio ||
                "This GitHub profile has no bio yet. The repositories are the real introduction."}
            </p>

            <div className="profile-stats">
              {stats.map(([label, value]) => (
                <div className="profile-stat" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="profile-facts">
              {facts.map(([label, value]) => (
                <div className="profile-fact" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}

              {profile.blog ? (
                <div className="profile-fact">
                  <span>Website</span>
                  <a
                    href={normalizeUrl(profile.blog)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {profile.blog} ↗
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </article>

        <div className="about-note">
          <p className="state-kicker">No mock data</p>
          <p>
            Everything on this page comes from the public GitHub REST API. If
            the profile changes on GitHub, this page changes on the next load.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
