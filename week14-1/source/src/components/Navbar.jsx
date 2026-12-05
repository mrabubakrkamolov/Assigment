import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { GITHUB_PROFILE } from "../config";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/exercises", label: "Exercises 1-4" },
  { to: "/explorer", label: "Repo Explorer" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-mark" aria-hidden="true">
          A
        </span>
        <span className="logo-text">
          ABU BAKR
          <small>WEEK 14 · GITHUB API</small>
        </span>
      </Link>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {link.label}
          </NavLink>
        ))}

        <a
          className="nav-github"
          href={GITHUB_PROFILE}
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
