"use client";

import { motion } from "framer-motion";
import { FaCode, FaMobileAlt, FaLaptopCode } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Software Engineering Project",
    icon: <FaLaptopCode className="text-4xl text-blue-500" />,
    description:
      "Used Agile and Jira to manage a full development lifecycle with detailed documentation: SDP, SRS, and TLSD.",
  },
  {
    id: 2,
    title: "Accessible Mobile App",
    icon: <FaMobileAlt className="text-4xl text-green-500" />,
    description:
      "Built a mobile-first webpage for a user with 1% vision using large fonts, high contrast, and text-to-voice. Delivered through service learning.",
    link: "/projects/accessible-app/accessible-app.html",
    external: true,
  },
  {
    id: 3,
    title: "Personal Portfolio Website",
    icon: <FaCode className="text-4xl text-purple-500" />,
    description:
      "Built this sleek portfolio with Next.js, Tailwind CSS, and Framer Motion. Responsive, animated, and SEO-ready.",
    link: "#top",
    external: false,
  },
];

const Projects = () => {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-20 px-6 max-w-6xl mx-auto text-center"
    >
      <h2 className="text-4xl font-extrabold mb-10 text-gray-800 dark:text-gray-100">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project) => {
          const cardContent = (
            <>
              <div className="mb-4 flex justify-center">{project.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition">
                {project.title}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {project.description}
              </p>
            </>
          );

          return (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.05 }}
              className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300"
            >
              {project.link ? (
                <a
                  href={project.link}
                  {...(project.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {cardContent}
                </a>
              ) : (
                cardContent
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Projects;
