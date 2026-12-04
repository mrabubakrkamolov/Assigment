# Week 14 — Part 1 — GitHub API Portfolio

A React Router portfolio powered entirely by the public GitHub REST API. The
visual theme matches the Week 13 Spider-Man builds.

Live site: <https://mrabubakrkamolov.github.io/Assigment/week14-1/>

## Homework checklist

- **`useFetch` hook** — `source/src/hooks/useFetch.js` returns
  `{ data, loading, error, reload }`, aborts stale requests with
  `AbortController`, checks `res.ok`, and handles `204 No Content`.
- **Projects page** — fetches
  `https://api.github.com/users/mrabubakrkamolov/repos?sort=updated&per_page=10`
  and renders a card per repo with name, description, language badge, stars,
  forks, topics, GitHub link and live-demo link.
- **Language filter** — `All | JavaScript | CSS | Python` using `useState` and
  `.filter()` on the repos array. Every button shows a live count.
- **Detail page** — `/projects/:name` fetches
  `https://api.github.com/repos/mrabubakrkamolov/{name}` and the last three
  commits from `/commits?per_page=3`.
- **About page** — fetches `https://api.github.com/users/mrabubakrkamolov` and
  shows the avatar, bio, followers, following, public repos and profile facts.
- **Deployed** to GitHub Pages under `week14-1/`.

The Projects page asks for the ten most recently updated repos, exactly as the
homework specifies. Repos outside that window are still reachable on GitHub.

## Structure

```text
week14-1/
├── index.html            Built entry point served by GitHub Pages
├── assets/               Built JS and CSS
├── favicon.svg
├── README.md
└── source/               Vite + React source project
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── scripts/publish.mjs
    └── src/
        ├── main.jsx      BrowserRouter + GitHub Pages redirect restore
        ├── App.jsx       Routes, nested Layout, 404 catch-all
        ├── Layout.jsx    Navbar, footer, scroll reset
        ├── config.js     GitHub username, endpoints, language filter list
        ├── hooks/
        │   └── useFetch.js
        ├── utils/
        │   └── format.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── RepoCard.jsx
        │   ├── Loading.jsx
        │   └── ErrorMessage.jsx
        └── pages/
            ├── Home.jsx
            ├── Projects.jsx
            ├── ProjectDetail.jsx
            ├── About.jsx
            └── NotFound.jsx
```

## Run locally

```bash
cd source
npm install
npm run dev
```

Vite serves the app at `/Assigment/week14-1/`.

## Build

```bash
cd source
npm run build
```

The build writes to `source/dist/`, then `scripts/publish.mjs` copies the static
output into the `week14-1/` folder so GitHub Pages can serve it directly.

## GitHub Pages deep links

The repository-root `404.html` catches missing paths under
`/Assigment/week14-1/` and redirects them to the SPA with the route preserved.
`src/main.jsx` restores the original URL before React Router mounts, so a
refresh on `/Assigment/week14-1/projects/portfolio` still works.

## Notes

- No token is used, so the demo relies on GitHub's unauthenticated rate limit
  (60 requests per hour). Error states explain a `403`/`429` and offer a retry.
- All project data is real API data; empty descriptions, topics and links are
  handled with friendly fallbacks.
