import React, { useEffect, useRef } from "react";
import "./Footer.css";

export default function Footer() {
  const footerRef = useRef(null);

  // Floating particles generation
  useEffect(() => {
    const footer = footerRef.current;

    const spawnParticle = () => {
      const p = document.createElement("span");
      p.className = "ft-particle";
      p.style.left = `${Math.random() * 100}%`;
      footer.appendChild(p);

      setTimeout(() => p.remove(), 3000);
    };

    const interval = setInterval(spawnParticle, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © {new Date().getFullYear()} <span className="name">Shalini Gupta</span>
        </p>
        <p className="footer-love">
          Built with <span className="heart">❤️</span>
        </p>
      </div>
    </footer>
  );
}
