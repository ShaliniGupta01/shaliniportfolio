
import React from "react";
import "./Certificates.css";
const certificates = [
 
  {
    year: "2025",
    title: "Full Stack Web Developer (MERN)",
    institute: "Cuvette Tech",
    desc: "Successfully completed a 6-month Full-Stack Web Development + DSA Internship, mastering MERN stack, APIs, database design, responsive UI, and real-world projects.",
    link: "https://myportfoliosg22.netlify.app/assets/certificate5-Dy9IC9Oy.jpg",
  },
  {
    year: "2024",
    title: "Final Year Project",
    institute: "Council of Science & Information Technology (CST), UP",
    desc: "Project: 'Nomophobia Detection using Machine Learning Algorithm'.",
    link: "https://myportfoliosg22.netlify.app/assets/certificate1-DYrtzjG9.png",
  },
  {
    year: "2024",
    title: "Paper Presentation",
    institute: "ICISC, Poornima Institute of Engineering & Technology, Jaipur",
    desc: "Presented paper: 'Unraveling Nomophobia: Exploratory Data Analysis using Python'.",
    link: "https://myportfoliosg22.netlify.app/assets/certificate2-DQFRPXT2.png",
  },
  {
    year: "2025",
    title: "Web Development Internship",
    institute: "Internshala",
    desc: "Completed Web Development Internship Training. Achieved notable score.",
    link: "https://myportfoliosg22.netlify.app/assets/certificate3-CmMSB7sB.png",
  },
  {
    year: "2025",
    title: "See Caller Internship",
    institute: "Unstop",
    desc: "Certified for dedication in See Caller’s Web Development Internship.",
    link: "https://myportfoliosg22.netlify.app/assets/certificate4--VSi2nF4.png",
  },
];


export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <h2 className="h2">Achievements & Certificates</h2>
      <div className="timeline">
        {certificates.map((c, i) => (
          <div
            key={i}
            className="timeline-item"
            style={{ "--i": `${i * 0.2}s` }} // animation delay
            data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
          >
            <div className="circle"></div>
            <div className="content-box">
              <span className="year">{c.year}</span>
              <h3 className="title">{c.title}</h3>
              <p className="institute">Institute: {c.institute}</p>
              <p className="desc">{c.desc}</p>
              <a className="btn" href={c.link} target="_blank" rel="noreferrer">
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
