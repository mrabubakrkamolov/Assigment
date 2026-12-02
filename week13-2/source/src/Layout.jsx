import { useEffect, useState } from "react";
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
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-theme") !== "light";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "portfolio-theme",
        darkMode ? "dark" : "light",
      );
    } catch {
      // Ignore storage failures (private mode, blocked storage).
    }
  }, [darkMode]);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <ScrollToTop />

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main>
        <Outlet />
      </main>

      <footer>
        <div>
          <span>ABU BAKR</span>
          <p>Computer Science Student & Developer</p>
        </div>

        <p>© 2026 Abu Bakr Kamolov</p>
      </footer>
    </div>
  );
}

export default Layout;
