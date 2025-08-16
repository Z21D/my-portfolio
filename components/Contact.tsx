"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok) {
        setStatus("Message Sent! ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Error: " + result.message);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("Error sending message. Try again later.");
    }
  };

  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0, y: 50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-16 px-6 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4 max-w-md mx-auto">
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" className="p-3 border rounded-lg" required />
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" className="p-3 border rounded-lg" required />
        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows={4} className="p-3 border rounded-lg" required></textarea>
        <button type="submit" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-transform duration-300 transform hover:scale-105 hover:shadow-lg">
          Send Message
        </button>
      </form>
      {status && <p className="mt-4 text-lg font-semibold">{status}</p>}
    </motion.section>
  );
};

export default Contact;
