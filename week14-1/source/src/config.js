export const GITHUB_USERNAME = "mrabubakrkamolov";

export const GITHUB_API = "https://api.github.com";

export const GITHUB_PROFILE = `https://github.com/${GITHUB_USERNAME}`;

// per_page=100 keeps every public repo available to the language filter.
export const REPOS_URL =
  `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

export const PROFILE_URL = `${GITHUB_API}/users/${GITHUB_USERNAME}`;

export const repoUrl = (name) =>
  `${GITHUB_API}/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

export const commitsUrl = (name) => `${repoUrl(name)}/commits?per_page=3`;

export const LANGUAGES = ["All", "JavaScript", "CSS", "Python"];
