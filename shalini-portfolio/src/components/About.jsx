import React from "react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section" style={{ paddingTop: 30 }}>
      <h2 className="h2">About Me</h2>
      <div className="card" data-aos="fade-up">
        <p className="intro">
          <span className="name-text">  I'm Shalini Gupta</span>
          , <br />
          <span className="bubble-text">
            M<span>E</span>R<span>N</span> F<span>U</span>L<span>L</span> S<span>T</span>A<span>C</span>K D<span>E</span>V<span>E</span>L<span>O</span>P<span>E</span>R
          </span>
        </p>
        <p className="muted">
          <span className="para-color1">
            Creative & Results-Driven Full Stack Developer. I specialize in
            building dynamic, high-performance web applications using React,
            Redux, Node.js, Express, and MongoDB. I create responsive,
            user-friendly interfaces and robust backend solutions that scale
            effortlessly. With a keen eye for clean, maintainable code and
            modern design principles, I transform complex problems into seamless
            digital experiences.
          </span>{" "}
          <span className="para-color2">
            Passionate about emerging technologies, I continuously enhance my
            skills to deliver innovative solutions. Experienced in REST APIs,
            state management, authentication, and CI/CD workflows, I thrive in
            collaborative teams, turning ideas into functional, impactful
            products.
          </span>
        </p>
      </div>
    </section>
  );
}
