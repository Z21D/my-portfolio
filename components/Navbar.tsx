// 1. Improved Navbar with animated, rectangle-style links + 'Skills' link
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Navbar = ({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/30 dark:bg-black/30 shadow-sm transition-colors"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo + Name */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setShowModal(true)}
          >
            <img
              src="/images/profile.jpg"
              alt="Zaid Hedaya"
              className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-gray-700 transition-transform hover:scale-105"
            />
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Zaid Hedaya
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-4">
            {["about", "projects", "skills", "contact"].map((section) => (
              <Link
                key={section}
                href={`#${section}`}
                className="px-4 py-2 rounded-md text-sm font-semibold text-gray-800 dark:text-gray-200 bg-white/50 dark:bg-gray-800 hover:bg-blue-500 hover:text-white transition-all"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            ))}
          </div>

          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Dark Mode"
            className="p-2 rounded-lg text-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            {darkMode ? "🌙" : "☀️"}
          </motion.button>
        </div>
      </motion.nav>

      {/* Modal with Enlarged Image */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.img
              src="/images/profile.jpg"
              alt="Zaid Hedaya Large"
              className="max-w-sm w-80 h-80 rounded-full border-4 border-white shadow-xl object-cover"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
