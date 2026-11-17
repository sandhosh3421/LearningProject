
import React from "react";
import { NavLink } from "react-router-dom";

function Footer() {
    return (
        <div className="container">
            <footer className="site-footer mt-3 mb-0">
                <div className="footer-layout">

                    {/* Navigation */}
                    <div className="footer-navigation">
                        <div className="footer-nav">
                            <NavLink to="/notifications">Notifications</NavLink>
                            <NavLink to="/feedback">Feedback</NavLink>
                            <NavLink to="/about">About</NavLink>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="footer-copyright-section">
                        <p className="footer-copyright">
                            © {new Date().getFullYear()} SongBook. All rights reserved.
                        </p>
                    </div>

                    {/* Social Media */}
                    <div className="footer-social-section">
                        <div className="footer-socials">
                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                                 aria-label="Instagram"><i className="bi bi-instagram"></i></a>

                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
                                 aria-label="Facebook"><i className="bi bi-facebook"></i></a>

                            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer"
                                 aria-label="YouTube"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Footer;
