"use client";

import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";
import { useMemo } from "react";

const ParticlesBackground = () => {
  const options = useMemo(() => ({
    fullScreen: { enable: true, zIndex: -1 },
    background: { color: "transparent" },
    particles: {
      number: {
        value: 60,
        density: { enable: true, width: 800 }, // 'width' for newer versions
      },
      color: { value: "#ffffff" },
      links: { enable: true, color: "#ffffff", distance: 150 },
      move: { enable: true, speed: 1 },
      size: { value: 2 },
      opacity: { value: 0.3 },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
      },
    },
    detectRetina: true,
  }), []);

  return <Particles id="tsparticles" options={options} />;
};

export default ParticlesBackground;
