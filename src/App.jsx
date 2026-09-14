import { useState, useEffect, useCallback } from "react";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";
import Portfolio from "./components/Portfolio.jsx";
import StatsBar from "./components/StatsBar.jsx";
import VisionMission from "./components/VisionMission.jsx";
import Process from "./components/Process.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ClosingCTA from "./components/ClosingCTA.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);

  // pick up the visitor's system preference on first load
  useEffect(() => {
    const prefersLight =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    setTheme(prefersLight ? "light" : "dark");
  }, []);

  // header state + scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (y / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return (
    <div className="root" data-theme={theme}>
      <div className="progress" style={{ width: `${progress}%` }} />
      <Header theme={theme} onToggleTheme={toggleTheme} scrolled={scrolled} />

      <Hero />
      <WhatWeDo />
      <Portfolio />
      <StatsBar />
      <VisionMission />
      <Process />
      <Testimonials 
       onAdminTrigger={() => setAdminOpen(true)}
        />
      <ClosingCTA />
      <AdminPanel
  open={adminOpen}
  onClose={() => setAdminOpen(false)}
/>

      <Contact />
      <Footer />
    </div>
  );
}
