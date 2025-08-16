"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaCss3Alt, FaHtml5, FaJs, FaDatabase } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiTypescript } from "react-icons/si";

const Skills = () => {
  const skills = [
    { icon: FaReact, name: "React.js" },
    { icon: SiNextdotjs, name: "Next.js" },
    { icon: SiTailwindcss, name: "Tailwind CSS" },
    { icon: FaNodeJs, name: "Node.js" },
    { icon: SiTypescript, name: "TypeScript" },
    { icon: FaJs, name: "JavaScript" },
    { icon: SiMongodb, name: "MongoDB" },
    { icon: FaDatabase, name: "SQL" },
    { icon: FaCss3Alt, name: "CSS3" },
    { icon: FaHtml5, name: "HTML5" },
  ];

  return (
    <motion.section 
      id="skills" 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-16 px-6 max-w-5xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold mb-6">Skills & Tech Stack</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {skills.map((tech, index) => (
          <motion.div 
            key={index}
            whileHover={{ scale: 1.1 }}
            className="p-4 border rounded-lg shadow-lg flex flex-col items-center space-y-2 transition-transform duration-300"
          >
            <tech.icon className="text-4xl text-blue-500" />
            <span className="text-lg font-semibold">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
