
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const resumeItems = [
  { id: 1, category: "Tech", title: "Full-Stack Development", detail: "Built scalable apps with React, Next.js, Tailwind, Firebase." },
  { id: 2, category: "Tech", title: "Accessibility Project", detail: "Designed a voice-guided app for the visually impaired using HTML, CSS, and JS." },
  { id: 3, category: "Leadership", title: "Team Lead", detail: "Led 4-person group in delivering a full service-learning project with excellent feedback." },
  { id: 4, category: "Soft Skills", title: "Mentorship", detail: "Mentored peers on Git, coding practices, and team coordination." },
];

const ResumeSection = () => {
  const [filter, setFilter] = useState("All");

  const filteredItems = filter === "All"
    ? resumeItems
    : resumeItems.filter((item) => item.category === filter);

  return (
    <section id="resume" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800 dark:text-gray-100">Resume</h2>

      {/* Resume Filter Buttons */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {["All", "Tech", "Leadership", "Soft Skills"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition 
              ${filter === cat ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 dark:text-gray-100"}
              hover:bg-blue-500 hover:text-white`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resume Item Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-20">
        {filteredItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-6 rounded-xl shadow transition"
          >
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{item.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Embedded PDF */}
      <div className="w-full h-[700px] shadow-lg border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
        <iframe
          src="/Zaid_Hedaya_Resume2025.pdf"
          title="Zaid Hedaya Resume PDF"
          className="w-full h-full"
        />
      </div>
    </section>
  );
};

export default ResumeSection;
