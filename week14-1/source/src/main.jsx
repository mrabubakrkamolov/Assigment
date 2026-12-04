import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// GitHub Pages serves the repository-root 404.html for deep links. That page
// forwards the missing route as ?redirect=... so the SPA can restore it before
// React Router reads the URL.
const baseUrl = import.meta.env.BASE_URL;
const redirect = new URLSearchParams(window.location.search).get("redirect");

if (redirect && window.location.pathname === baseUrl) {
  const route = redirect.replace(/^\/+/, "");
  window.history.replaceState(null, "", `${baseUrl}${route}`);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter
      basename={baseUrl}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </BrowserRouter>
  </StrictMode>,
);
