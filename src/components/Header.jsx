
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `nav-link px-3 ${isActive ? "active fw-semibold" : ""}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-md navbar-light bg-white">
        <div className="container">

          {/* Logo */}
          <NavLink
            className="brand-title navbar-brand fw-bold"
            to="/"
            onClick={closeMenu}
          >
            Song Book
          </NavLink>

          {/* Right side: Navigation, Profile and Toggle */}
          <div className="header-right">

            {/* Collapsible Navigation */}
            <div
              className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
              id="mainNavbar"
            >
              <div className="navbar-nav ms-auto align-items-md-center">
                <NavLink to="/" end className={linkClass} onClick={closeMenu}>
                  Home
                </NavLink>

                <NavLink to="/songs" className={linkClass} onClick={closeMenu}>
                  Songs
                </NavLink>

                <NavLink to="/favourite" className={linkClass} onClick={closeMenu}>
                  Favourites
                </NavLink>

                <NavLink to="/prayer" className={linkClass} onClick={closeMenu}>
                  Prayer Request
                </NavLink>
              </div>
            </div>

            {/* Profile and Toggle */}
            <div className="header-actions">
              <NavLink to="/" className="profile-link" aria-label="Profile">
                <i className="bi bi-person"></i>
              </NavLink>

              <button
                className="navbar-toggler"
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-controls="mainNavbar"
                aria-expanded={menuOpen}
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
            </div>

          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
