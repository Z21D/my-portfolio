// components/ResumeFilter.tsx
"use client";

import { useState } from "react";

const resumeData = [
  { title: "Full-Stack Development", category: "Tech", content: "Built projects using Next.js, Tailwind, and Node.js." },
  { title: "Leadership", category: "Soft Skills", content: "Led a 4-member team in a service learning accessibility project." },
  { title: "Accessibility", category: "Tech", content: "Created an app for the visually impaired with text-to-voice support." },
  { title: "Communication", category: "Soft Skills", content: "Presented project pitches and guided peers through technical concepts." },
  { title: "UI/UX Design", category: "Tech", content: "Designed smooth, modern UIs with responsiveness and accessibility in mind." },
];

const categories = ["All", "Tech", "Soft Skills"];

const ResumeFilter = () => {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? resumeData : resumeData.filter(item => item.category === filter);

  return (
    <section id="resume" className="py-20 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Live Resume Highlights</h2>

      <div className="flex justify-center gap-4 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-lg border transition ${filter === cat ? "bg-blue-500 text-white" : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200"}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {filtered.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">{item.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ResumeFilter;
