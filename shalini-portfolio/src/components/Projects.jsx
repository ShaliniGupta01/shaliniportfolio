


import React, { useEffect } from "react";
import "./Projects.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import {
  SiMongodb,
  SiFirebase,
  SiJavascript,
  SiCss3,
  SiHtml5,
  SiExpress,
} from "react-icons/si";

import ticketingImg from "../assets/ticket.png";
import restaurantImg from "../assets/restro.png";
import notesImg from "../assets/note.png";
import galaxyImg from "../assets/galaxy.png";
import rpsImg from "../assets/rps.png";
import amazonImg from "../assets/am.png";
import pgLifeImg from "../assets/pg.png";

const projects = [
  {
    title: "Ticketing System",
    desc: `Goal: The primary goal of a ticketing system is to efficiently manage and resolve requests or issues by providing a centralized platform for tracking, assigning, and monitoring tickets. It ensures timely resolution, improves team collaboration, maintains accountability, and enhances customer or user satisfaction.

Process: The typical workflow of a ticketing system involves the following steps: Ticket Creation: Users submit a request or report an issue through a portal, email, or chat. Essential details like subject, description, priority, and attachments are included. Categorization & Prioritization: Tickets are automatically or manually categorized (e.g., IT, HR, Maintenance). Priority is assigned (High, Medium, Low) based on urgency and impact. Assignment: Tickets are assigned to the appropriate team or agent for resolution. Automatic or manual assignment ensures accountability. Resolution & Updates: Assigned personnel work on resolving the ticket. Users receive updates and notifications about the progress or resolution. Closure & Feedback: Once resolved, tickets are closed. Users may provide feedback for service improvement. Reporting & Analytics: Administrators can generate reports on ticket volume, resolution time, and team performance. Data helps identify bottlenecks and improve processes.

Features & Details: Feature Description Ticket Creation Users can submit tickets with subject, description, attachments, and priority. Categorization & Tagging Tickets are categorized for easy tracking (e.g., IT, HR, Support). Assignment & Escalation Tickets can be assigned to specific agents or teams, with escalation rules for overdue tickets. Status Tracking Track tickets with statuses like Open, In Progress, On Hold, Resolved, Closed. Notifications & Alerts Users and agents receive email or in-app alerts about updates or deadlines. Search & Filters Search tickets by ID, category, priority, or status for faster access. Reporting & Analytics Generate detailed reports to analyze ticket trends, resolution time, and performance. User & Role Management Admins can manage users, roles, and permissions for secure access. Feedback & Ratings Users can rate service or provide comments after ticket resolution. Knowledge Base Integration Integrate with FAQs or solutions to allow self-service and reduce ticket volume`,
    img: ticketingImg,
    link: "https://ticketing-system-project-frontend.vercel.app/",
    github: "https://github.com/ShaliniGupta01/TICKETING-SYSTEM-PROJECT",
    tech: [<FaReact />, <FaNodeJs />, <SiMongodb />, <SiJavascript />, <SiExpress />, <TbApi />, <SiCss3 />],
  },
  {
    title: "Restaurant Management System",
    desc: `Goal: The objective of this project was to create an all-in-one admin dashboard designed to streamline restaurant management by tracking chef performance, overseeing orders, analyzing sales patterns, and managing the menu effectively.

Development: The project was implemented with the MERN stack, featuring React.js and modular CSS for the frontend, Node.js and Express.js for backend API development, and MongoDB for data persistence. RESTful APIs facilitated CRUD functionality, with deployment handled on Render.

Key Features: The application offers real-time order and chef performance tracking, an analytics dashboard for sales and revenue trends, a responsive modular UI with error handling and toasts, and secure authentication with encrypted passwords.`,
    img: restaurantImg,
    link: "https://restaurant-management-system-projec.vercel.app/",
    github: "https://github.com/ShaliniGupta01/RESTAURANT-MANAGEMENT-SYSTEM-PROJECTS",
    tech: [<FaReact />, <FaNodeJs />, <SiMongodb />, <SiCss3 />, <SiJavascript />, <SiExpress />, <TbApi />],
  },
  {
    title: "Notes App",
    desc: `Lightweight notes app with instant create/edit/delete notes, local storage persistence and minimal UI designed for productivity.`,
    img: notesImg,
    link: "https://reactmoduletestsg.netlify.app/",
    github: "https://github.com/ShaliniGupta01/React-module-test",
    tech: [<FaReact />, <SiJavascript />, <SiHtml5 />, <SiCss3 />],
  },
  {
    title: "Galaxy Travel",
    desc: `Goal: Created Galaxy Travel, a web application designed to help users discover and explore travel destinations through an intuitive and visually appealing interface.

Development: Implemented using React.js with modular components, React Router for seamless navigation, and a fully responsive design to ensure optimal performance across devices.

Key Features: Features interactive destination cards, smooth scrolling effects, and a modern, modular UI that delivers an engaging and user-friendly experience.`,
    img: galaxyImg,
    link: "https://sgglxtrvl.netlify.app/",
    github: "https://github.com/ShaliniGupta01/Galaxy-Travel",
    tech: [<FaReact />, <SiCss3 />, <SiJavascript />],
  },
  {
    title: "Rock Paper Scissors Game",
    desc: `Classic RPS game with live score tracking, interactive UI, smooth animations and mobile-friendly experience.`,
    img: rpsImg,
    link: "https://javascriptmoduletest.netlify.app/",
    github: "https://github.com/ShaliniGupta01/JS-module-test",
    tech: [<SiJavascript />, <SiCss3 />],
  },
  {
    title: "PG Life",
    desc: `Led a comprehensive web development project focusing on the PG (Paying Guest) life experience.

Utilized a stack of HTML, CSS, JavaScript, Bootstrap, and PHP to create a dynamic and feature-rich platform.

1. PG Finder
2. Wish list PG
3. Account creation
4. User Authorization
5. Adding new PG
6. Update Availability
7. Facilities Available
8. Select Favorites.`,
    img: pgLifeImg,
    link: "https://sgpglife.netlify.app/",
    github: "https://github.com/ShaliniGupta01/PG-LIFE-PROJECT",
    tech: [<FaReact />, <SiMongodb />, <FaNodeJs />, <SiCss3 />],
  },
  {
    title: "Amazon Clone",
    desc: `The Amazon Clone Website is a fully functional e-commerce platform built using HTML and CSS. It replicates the familiar layout and design of Amazon, allowing users to browse and purchase products.

An Amazon clone app is a mobile application that replicates the functionality and features of the popular e-commerce platform, Amazon. It allows users to browse and purchase products, track orders, leave reviews, and more, just like on the original Amazon website.

The website aims to mimic Amazon's layout, including a navigation bar, search box, promotional hero section, product cards, and footer.`,
    img: amazonImg,
    link: "https://amazonclone098.netlify.app/",
    github: "https://github.com/ShaliniGupta01/Amazon-Clone",
    tech: [<FaReact />, <SiFirebase />, <SiCss3 />],
  },
];

export default function Projects() {
  useEffect(() => {
    let count = 0;
    const finalCount = projects.length;
    const counter = setInterval(() => {
      count++;
      document.getElementById("project-count").textContent = `(${String(count).padStart(2, "0")})`;
      if (count >= finalCount) clearInterval(counter);
    }, 100);

    AOS.init({ duration: 900, easing: "ease-in-out" });
  }, []);

  return (
    <section id="projects" className="section">
      <h2 className="h2">
        Projects <span id="project-count"></span>
      </h2>

      <div className="projects-container">
        {projects.map((p, i) => (
          <article
            key={i}
            className="card"
            style={{ "--i": i }}
            data-aos={i % 2 === 0 ? "fade-left" : "fade-right"}
          >
            <div className="card-img">
              <img src={p.img} alt={p.title} />
            </div>
            <div className="card-content">
              <h3 className="project-title">{p.title}</h3>
              <p style={{ whiteSpace: "pre-line" }}>{p.desc}</p>
              <div className="tech-icons">
                {p.tech.map((icon, idx) => (
                  <span key={idx} className="tech-icon">{icon}</span>
                ))}
              </div>
            </div>
            <div className="card-buttons">
              <a className="btn-ghost" href={p.link} target="_blank" rel="noreferrer">Live</a>
              <a className="btn" href={p.github} target="_blank" rel="noreferrer">Code</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
