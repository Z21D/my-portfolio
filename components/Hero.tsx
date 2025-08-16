"use client";

import { useEffect, useState } from "react";
import ParticlesBackground from "@/components/ParticlesBackground";
import { motion } from "framer-motion";

const gradientOptions = [
  "bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]",
  "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500",
  "bg-gradient-to-br from-blue-500 via-cyan-500 to-green-500",
  "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500",
  "bg-gradient-to-br from-fuchsia-500 via-rose-400 to-red-500",
];

const darkGradient = "bg-gradient-to-br from-black via-gray-900 to-gray-800";

const Hero = ({ darkMode }: { darkMode: boolean }) => {
  const [bgClass, setBgClass] = useState("");

  useEffect(() => {
    if (darkMode) {
      setBgClass(darkGradient);
    } else {
      const random = gradientOptions[Math.floor(Math.random() * gradientOptions.length)];
      setBgClass(random);
    }
  }, [darkMode]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className={`relative flex flex-col items-center justify-center text-center min-h-screen overflow-hidden text-white px-6 transition-colors duration-700 ${bgClass}`}
    >
      <ParticlesBackground />

      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-indigo-500/30 via-blue-500/10 to-purple-700/10 blur-3xl opacity-70 animate-pulse pointer-events-none" />

      {/* Hero Card */}
      <div className="z-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 max-w-2xl shadow-2xl">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          Hi, I&apos;m <span className="text-blue-400">Zaid</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-100 leading-relaxed"
        >
          I'm a Computer Science student and full-stack web developer driven by purpose and precision. I build elegant digital experiences, lead teams, mentor peers, and bring ideas to life – from accessible front-ends to robust, tested systems.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#projects"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
          >
            View Projects 🚀
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="/Zaid_Hedaya_Resume2025.pdf"
            download="Zaid_Hedaya_Resume2025.pdf"
            className="px-6 py-3 border border-white/30 bg-white/5 text-white rounded-lg shadow-md hover:bg-white/10 transition duration-300"
          >
            Download Resume 📄
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#resume"
            className="px-6 py-3 border border-white/30 bg-white/5 text-white rounded-lg shadow-md hover:bg-white/10 transition duration-300"
          >
            View Resume 🔍
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
