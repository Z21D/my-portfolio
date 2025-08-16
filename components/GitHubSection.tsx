
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Repo = {
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
};

const GitHubSection = () => {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch("https://api.github.com/users/Z21D/repos");
        const data: Repo[] = await res.json();
        setRepos(data.slice(0, 6)); // display top 6
      } catch (error) {
        console.error("Error fetching repos:", error);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="github" className="py-20 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-extrabold mb-10 text-gray-800 dark:text-gray-100">GitHub Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {repos.map((repo) => (
          <motion.a
            key={repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            className="block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-lg transition"
          >
            <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {repo.name}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
              {repo.description}
            </p>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ⭐ {repo.stargazers_count} | {repo.language}
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default GitHubSection;
