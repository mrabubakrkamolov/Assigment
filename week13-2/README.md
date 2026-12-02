# Week 13 — Part 2 — React Router Portfolio

A React Router v6 single-page portfolio built from the existing portfolio design.

Live site: <https://mrabubakrkamolov.github.io/Assigment/week13-2/>

## Structure

```text
week13-2/
├── index.html            Built entry point served by GitHub Pages
├── assets/               Built JS and CSS
├── favicon.svg
├── icons.svg
├── README.md
└── source/               Vite + React source project
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── scripts/publish.mjs
    └── src/
        ├── main.jsx      BrowserRouter + GitHub Pages redirect restore
        ├── App.jsx       Routes, nested Layout, 404 catch-all
        ├── Layout.jsx    Shared navbar, footer, theme, scroll reset
        ├── data.js       Project data, filters, and stats
        ├── components/
        └── pages/
            ├── Home.jsx
            ├── About.jsx
            ├── Projects.jsx
            ├── ProjectDetail.jsx
            ├── Contact.jsx
            └── NotFound.jsx
```

## Homework requirements

- `BrowserRouter` wraps the app; routes are declared with `Routes` and `Route`
- Shared `Layout` renders the navbar and footer around an `Outlet`
- Home, About, Projects, and Contact pages
- `NavLink` navigation with active styling
- Project data lives in `src/data.js`
- Every project links to `/projects/:id`
- `ProjectDetail` reads the route parameter with `useParams`
- Back button uses `useNavigate(-1)`
- Contact is a controlled React form that logs its data to the console
- `path="*"` renders the 404 page for unknown routes
- Responsive layout and light/dark theme

## Run locally

```bash
cd source
npm install
npm run dev
```

Vite serves the app at `/Assigment/week13-2/`.

## Build

```bash
cd source
npm run build
```

The build writes to `source/dist/`, then `scripts/publish.mjs` copies the static
output into the `week13-2/` folder so GitHub Pages can serve it directly.

## GitHub Pages deep links

The repository-root `404.html` catches missing paths under `/Assigment/week13-2/`
and redirects them to the SPA with the route preserved. `src/main.jsx` restores
the original URL before React Router mounts, so refreshing a page such as
`/Assigment/week13-2/projects/1` still works.
