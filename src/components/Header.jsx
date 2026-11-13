import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const linkClass = ({ isActive }) =>
    `nav-link px-3 ${isActive ? "active fw-semibold" : ""}`;

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-md navbar-light bg-white">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            Song Book
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="sm navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <div className="navbar-nav ms-auto align-items-lg-center">
              <NavLink to="/" end className={linkClass}>Home</NavLink>
              <NavLink to="/songs" className={linkClass}>Songs</NavLink>
              <NavLink to="/favourite" className={linkClass}>Favourites</NavLink>
              <NavLink to="/notifications" className={linkClass}>Notifications</NavLink>
              <NavLink to="/prayer" className={linkClass}>Prayer</NavLink>
              <NavLink to="/feedback" className={linkClass}>FeedBack</NavLink>
              <NavLink to="/about" className={linkClass}>About</NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
