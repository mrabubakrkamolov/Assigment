import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout() {
  return (
    <div className="app">
      <div className="web-backdrop" aria-hidden="true" />
      <ScrollToTop />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <span className="footer-brand">ABU BAKR</span>
          <p>Week 14 · GitHub API Integration</p>
        </div>

        <p>React Router + GitHub REST API · 2026</p>
      </footer>
    </div>
  );
}

export default Layout;
