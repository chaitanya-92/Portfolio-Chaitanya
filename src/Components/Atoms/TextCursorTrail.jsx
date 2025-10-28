import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function TextCursorTrail({
  text = "ReactBits",
  delay = 0.01,
  spacing = 100,
  followMouseDirection = true,
  randomFloat = true,
  exitDuration = 0.5,
  removalInterval = 30,
  maxPoints = 5,
}) {
  const [trail, setTrail] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse movement
  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, time: Date.now() }];
        return newTrail.slice(-maxPoints);
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [maxPoints]);

  // Remove trail items when mouse stops moving
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.slice(1));
    }, removalInterval);
    return () => clearInterval(interval);
  }, [removalInterval]);

  // Helper for random offsets
  const rand = (max) => (randomFloat ? Math.random() * max - max / 2 : 0);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
      {trail.map((point, i) => {
        const rotation = followMouseDirection ? Math.atan2(
          point.y - mousePos.y,
          point.x - mousePos.x
        ) * (180 / Math.PI) : 0;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, x: point.x, y: point.y }}
            animate={{
              opacity: 1,
              scale: 1,
              x: point.x + rand(spacing / 5),
              y: point.y + rand(spacing / 5),
              rotate: rotation + rand(15),
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: exitDuration,
              delay: i * delay,
            }}
            className="absolute text-2xl font-bold text-emerald-500 select-none"
            style={{
              transform: `translate(-50%, -50%)`,
            }}
          >
            {text[i % text.length]}
          </motion.div>
        );
      })}
    </div>
  );
}
