"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section 
      id="about" 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-16 px-6 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold mb-6">About Me</h2>
      <p className="text-lg max-w-2xl mx-auto">
  I'm Zaid Hedaya — a passionate and results-driven Computer Science student at Saint Mary’s University. I specialize in full-stack web development, automated testing, and Agile project management. With a strong foundation in React, TypeScript, Tailwind CSS, and Cypress, I bring both creativity and structure to every project. Beyond code, I’ve led student societies, mentored peers, and worked in fast-paced environments where teamwork and adaptability are key. I thrive on turning ideas into smooth, high-quality web experiences that are inclusive and impactful.
</p>

    </motion.section>
  );
};

export default About;
