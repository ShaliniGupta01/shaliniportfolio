import React, { useEffect, useRef } from "react";
import "./Contact.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftImgRef = useRef(null);
  const formRef = useRef(null);
  const inputsRef = useRef([]);
  const btnRef = useRef(null);
  const particleThrottle = useRef(0);

  useEffect(() => {
    // GSAP reveal timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
      },
    });

    tl.from(headingRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .from(leftImgRef.current, {
        x: -80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      }, "-=0.5")
      .from(formRef.current, {
        x: 80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      }, "-=0.7")
      .from(inputsRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      }, "-=0.6");

    // heading subtle pulse + scan (handled in CSS animation too)
    gsap.to(headingRef.current, {
      textShadow: "0 0 30px rgba(0,255,255,0.6)",
      duration: 1.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Image tilt based on mouse position
    const imgEl = leftImgRef.current;
    const onImgMove = (e) => {
      const rect = imgEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rx = gsap.utils.clamp(-12, 12, -dy / 30);
      const ry = gsap.utils.clamp(-12, 12, dx / 30);
      gsap.to(imgEl, { rotationX: rx, rotationY: ry, scale: 1.06, transformPerspective: 800, transformOrigin: "center", duration: 0.4, ease: "power3.out" });
    };
    const onImgLeave = () => {
      gsap.to(imgEl, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.6, ease: "power3.out" });
    };
    imgEl.addEventListener("mousemove", onImgMove);
    imgEl.addEventListener("mouseleave", onImgLeave);

    // Magnetic button effect
    const btn = btnRef.current;
    const onBtnMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width;
      const my = (e.clientY - rect.top) / rect.height;
      const tx = (mx - 0.5) * 18; // translate
      const ty = (my - 0.5) * 10;
      gsap.to(btn, { x: tx, y: ty, scale: 1.03, duration: 0.25, ease: "power3.out" });
    };
    const onBtnLeave = () => gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.35, ease: "power3.out" });
    btn.addEventListener("mousemove", onBtnMove);
    btn.addEventListener("mouseleave", onBtnLeave);

    // Particle sparks on mouse over section (throttled)
    const section = sectionRef.current;
    const spawnParticle = (x, y) => {
      const p = document.createElement("span");
      p.className = "ct-particle";
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      section.appendChild(p);

      gsap.to(p, {
        x: gsap.utils.random(-40, 40),
        y: gsap.utils.random(-80, -20),
        opacity: 0,
        scale: gsap.utils.random(0.6, 1.4),
        duration: gsap.utils.random(0.7, 1.3),
        ease: "power2.out",
        onComplete: () => p.remove(),
      });
    };

    const onSectionMove = (e) => {
      const now = Date.now();
      if (now - particleThrottle.current > 60) {
        particleThrottle.current = now;
        const rect = section.getBoundingClientRect();
        spawnParticle(e.clientX - rect.left, e.clientY - rect.top);
      }
    };
    section.addEventListener("mousemove", onSectionMove);

    // cleanup
    return () => {
      imgEl.removeEventListener("mousemove", onImgMove);
      imgEl.removeEventListener("mouseleave", onImgLeave);
      btn.removeEventListener("mousemove", onBtnMove);
      btn.removeEventListener("mouseleave", onBtnLeave);
      section.removeEventListener("mousemove", onSectionMove);
      tl.kill();
    };
  }, []);

  // helper to collect inputs refs
  const setInputRef = (el, i) => {
    inputsRef.current[i] = el;
  };

  return (
    <section id="contact" ref={sectionRef}>
      <h1 ref={headingRef} className="neon-title">Let's Connect.</h1>

      <div className="contact-container">
        <div className="leftcontact">
          <img
            ref={leftImgRef}
            src="https://media.istockphoto.com/id/2185872801/photo/software-programmer-or-coder-woman.webp?a=1&b=1&s=612x612&w=0&k=20&c=W7KkthrsOLJlO0yUSb8_1ljL00qQVGpyYu65EeNtizc="
            alt="Developer Working on Computer"
            draggable="false"
            onDragStart={(e) => e.preventDefault()}
          />
        </div>

        <div className="rightcontact">
          <form
            ref={formRef}
            action="https://formspree.io/f/mzzjjrvo"
            method="POST"
            className="glass-form"
          >
            <div className="scan-overlay" aria-hidden />
            <input ref={(el) => setInputRef(el, 0)} name="Username" type="text" placeholder="Name" required />
            <input ref={(el) => setInputRef(el, 1)} name="Email" type="email" placeholder="Email" required />
            <textarea ref={(el) => setInputRef(el, 2)} name="message" placeholder="Message" required></textarea>
            <input ref={btnRef} type="submit" className="btn" value="Send Message" />
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
