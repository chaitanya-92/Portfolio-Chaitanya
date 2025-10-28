import React from "react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-md text-left"
    >
      <h1 className="text-5xl font-extrabold mb-4">
        Hi, I'm <span className="text-emerald-500">Chaitanya</span>
      </h1>

      <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
        <span className="text-emerald-400 font-medium">20, Software Engineer</span>
        <br />
        <span className="text-emerald-400 font-medium">Pune, India</span>
        <br />
        <br />
        Passionate about building elegant and performant web applications using
        <b> React</b>, <b>Next.js</b>, and <b>TypeScript</b>. I enjoy solving
        real-world problems and bringing ideas to life through clean and creative UI.
      </p>
    </motion.section>
  );
}
