import React, { useState } from "react";
import profilePic from "../assets/dev.png";
import "./Hero.css";

// Icons
import { FaReact, FaNodeJs, FaDatabase, FaCss3Alt, FaJsSquare, FaBars, FaTimes } from "react-icons/fa";
import { SiTailwindcss, SiRedux, SiExpress } from "react-icons/si";
import { FaUser, FaTools, FaProjectDiagram, FaAward, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    { name: "React", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "MongoDB", icon: <FaDatabase /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJsSquare /> },
    { name: "Tailwind", icon: <SiTailwindcss /> },
    { name: "Redux", icon: <SiRedux /> },
    { name: "Express", icon: <SiExpress /> },
  ];

  const menuItems = [
    { name: "", href: "#about", icon: <FaUser /> },
    { name: "", href: "#skills", icon: <FaTools /> },
    { name: "", href: "#projects", icon: <FaProjectDiagram /> },
    { name: "", href: "#achievements", icon: <FaAward /> },
    { name: "", href: "#contact", icon: <FaEnvelope /> },
  ];

  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* IMAGE + SKILLS CIRCLE */}
        <div className="hero-visual">
          <div className="skills-circle">
            {skills.map((skill, index) => (
              <div key={index} className="skill">
                {skill.icon}
              </div>
            ))}
          </div>

          <div className="hero-image-wrapper">
            <img src={profilePic} alt="Shalini" />
          </div>
        </div>

        {/* TEXT CONTENT */}
        <div className="hero-content">
          <div className="hero-highlights">
            <div className="highlight">🚀 Full-Stack Web Developer</div>
            <div className="highlight">💡 Turning Ideas Into Reality</div>
            <div className="highlight">🎯 Clean UI • Smart Logic</div>
          </div>

          <div className="hero-contacts">
            <div className="muted">Contacts:</div>
            <a className="pill" href="mailto:sg260341@gmail.com">sg260341@gmail.com</a>
            {/* <a className="pill" href="tel:+918115585536">+91 8115585536</a> */}
          </div>
        </div>

       {/* GLASS CARDS ON RIGHT */}
<div className="glass-card" style={{ top: '25%', right: '2px' }}>
  <p className="exp">Experience</p>
  <p>1+ years in Full-Stack Development</p>
  <div className="floating-dots">
    <span></span>
  </div>
</div>

<div className="glass-card" style={{ top: '55%', right: '40px' }}>
  <p className="pro">Projects</p>
  <p>7+ Live Projects</p>
  <div className="floating-dots">
    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
  </div>
</div>


        {/* Hamburger menu */}
        <div className="hamburger-wrapper">
          <div className="hamburger-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </div>

          {menuOpen && (
            <div className="hamburger-menu">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="hamburger-menu-item"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="menu-icon">{item.icon}</span> {item.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
