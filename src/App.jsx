import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  useEffect(() => {
    const progress = document.getElementById("scrollProgress");
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max ? (scrollY / max) * 100 : 0}%`;
    };
    const reveal = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("show");
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(e => reveal.observe(e));
    addEventListener("scroll", update, { passive: true });
    update();
    return () => { reveal.disconnect(); removeEventListener("scroll", update); };
  }, []);

  return <>
    <div className="noise" />
    <div className="grid-bg" />
    <div className="scroll-progress" id="scrollProgress" />
    <Navbar />
    <main>
      <Hero /><Ticker /><About /><Skills /><Projects />
      <Experience /><Achievements /><Contact />
    </main>
    <footer>
      <span>© 2026 Ravivarman</span>
      <span>Designed & built with curiosity.</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  </>;
}
