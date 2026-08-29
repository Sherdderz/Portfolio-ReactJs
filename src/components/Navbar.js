import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MenuIcon, CloseIcon, MoonIcon, SunIcon } from "./Icons";
import useTheme from "../helpers/useTheme";
import "../styles/Navbar.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
];

function Navbar() {
  const [expandNavbar, setExpandNavbar] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    setExpandNavbar(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar-inner" aria-label="Main navigation">
        <NavLink to="/" className="brand">
          <span className="brand-mark">MRG</span>
          <span className="brand-text">
            Muhammad Rizky Gaez
            <small>Odoo Specialist</small>
          </span>
        </NavLink>

        <div className={`nav-links ${expandNavbar ? "open" : ""}`}>
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="icon-button toggle-button"
            onClick={() => setExpandNavbar((prev) => !prev)}
            aria-expanded={expandNavbar}
            aria-label={expandNavbar ? "Close menu" : "Open menu"}
          >
            {expandNavbar ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
