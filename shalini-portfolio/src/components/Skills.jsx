import React from "react";
import "./Skills.css";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaGit } from "react-icons/fa";
import { SiRedux, SiTailwindcss, SiExpress, SiMongodb } from "react-icons/si";
import { TbApi } from "react-icons/tb";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
      { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
      { name: "JavaScript", icon: <FaJsSquare color="#F7DF1E" /> },
      { name: "React", icon: <FaReact color="#61DAFB" /> },
      { name: "Redux", icon: <SiRedux color="#764ABC" /> },
      { name: "Tailwind", icon: <SiTailwindcss color="#38B2AC" /> },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs color="#339933" /> },
      { name: "Express", icon: <SiExpress color="#000000" /> },
      { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
    ],
  },
  {
    category: "API & Tools",
    items: [
      { name: "REST API", icon: <TbApi color="#FF6F61" /> },
      { name: "Git", icon: <FaGit color="#F05032" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="h2">Skills</h2>
      <div className="skills-wrapper">
        {skills.map((group, i) => (
          <div
            className="skill-group"
            key={i}
            data-aos="fade-up"
            data-aos-delay={i * 200}
          >
            <div className="skill-category">{group.category}</div>
            <div className="keyboard-grid">
              {group.items.map((skill, idx) => (
                <div className="skill-key" key={idx}>
                  {skill.icon}
                  <span className="tooltip">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
