"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectsSection from "@/components/Projects";
import Skills from "@/components/Skills";
import ResumeSection from "@/components/ResumeSection";
import GitHubSection from "@/components/GitHubSection";
import ContactSection from "@/components/Contact";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode) setDarkMode(JSON.parse(savedMode));
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <div
      id="top"
      className={`min-h-screen ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      } transition-all`}
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero darkMode={darkMode} />
      <About />
      <ProjectsSection />
      <Skills />
      <ResumeSection />
      <GitHubSection />
      <ContactSection />
    </div>
  );
}
