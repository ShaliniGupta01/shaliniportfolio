import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar-wrapper">
      <div className="navbar-container">
        <div className="navbar-logo-section">
          <div className="navbar-logo">SG</div>
          <div className="navbar-name">
            <div className="navbar-fullname">Shalini Gupta</div>
            <div className="navbar-title">MERN Stack Developer</div>
          </div>
        </div>

        <nav className="navbar-links">
          <a href="#about" className="navbar-item">About</a>
          <a href="#skills" className="navbar-item">Skills</a>
          <a href="#projects" className="navbar-item">Projects</a>
          <a href="#contact" className="navbar-item">Contact</a>

          <div className="navbar-social-icons">
            <a href="#" aria-label="github"><FaGithub /></a>
            <a href="#" aria-label="linkedin"><FaLinkedin /></a>
          </div>
        </nav>
      </div>
    </header>
  );
}
