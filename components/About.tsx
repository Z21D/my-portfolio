"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
        <p className="text-lg leading-relaxed">
          I&apos;m a 4th-year Computer Science student at Saint Mary&apos;s University with a passion for building meaningful digital experiences.
          From clean front-end design to scalable back-end logic, I thrive on bringing ideas to life through code.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
