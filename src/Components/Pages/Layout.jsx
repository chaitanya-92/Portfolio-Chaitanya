// src/Components/Pages/Layout.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import Navbar from "../Molecules/Navbar";
import Eyes from "../Atoms/Eyes";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Layout({ pages = [] }) {
  const [currentPage, setCurrentPage] = useState(0);
  const theme = useSelector((state) => state.theme.theme);

  const bgColor = theme === "yellow" ? "#FFD94D" : "#0a0a0a";
  const textColor = theme === "yellow" ? "#000" : "#ededed";
  const gridLine =
    theme === "yellow" ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.05)";

  const bgGridStyle = {
    backgroundColor: bgColor,
    color: textColor,
    backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px),
                      linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
    backgroundSize: "50px 50px",
    transition: "background-color 0.3s, color 0.3s, background-image 0.3s",
  };

  const handleNext = () =>
    setCurrentPage((prev) => (prev + 1) % pages.length);
  const handlePrev = () =>
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);

  return (
    <div
      style={bgGridStyle}
      className="h-screen w-screen overflow-hidden relative"
    >
      {/* Navbar */}
      <header className="absolute top-0 left-0 w-full z-30">
        <Navbar />
      </header>

      {/* Eyes */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <Eyes />
      </div>

      {/* Page Transition Container */}
      <div className="absolute inset-0 pt-24 px-6 sm:px-16 lg:px-24">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentPage}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -30 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 
                       gap-4 items-center justify-items-center h-full"
          >
            {/* Each section (4 components) */}
            {pages[currentPage]}
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 z-20">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full border border-current hover:scale-110 transition"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full border border-current hover:scale-110 transition"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
