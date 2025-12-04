import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="app-wrapper">
      
      {/* Animated Background Effects  */}
      
      <div className="neon-grid"></div>

      
      <div className="nebula"></div>
      <div className="nebula"></div>

      
      <div className="twinkle-layer"></div>

    
      <div className="sparks">
        <span></span><span></span><span></span><span></span>
      </div>

      {/* Shooting stars */}
      <div className="shooting-star" style={{ left: "80%", animationDelay: "1s" }}></div>
      <div className="shooting-star" style={{ left: "25%", animationDelay: "3s" }}></div>
      <div className="shooting-star" style={{ left: "60%", animationDelay: "5.5s" }}></div>

      {/* Vertical neon lines glow */}
      <div className="neon-lines">
        <span></span><span></span><span></span>
      </div>

      {/* 🔹 Main Website Content 🔹 */}
      <div className="content">
        <Navbar />

        <main>
          <Hero />
          <div className="container">
            <About />
            <Skills />
            <Projects />
            <Certificates />
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
