import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

export default function Eyes() {
  const leftEye = useRef(null);
  const rightEye = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const animationId = useRef(null);

  const theme = useSelector((state) => state.theme.theme);
  const eyesVisible = useSelector((state) => state.eye.visible);

  const normalEyeBg = theme === "yellow" ? "#000" : "#fff";
  const normalPupilColor = theme === "yellow" ? "#fff" : "#000";
  const oppositeColor = theme === "yellow" ? "#fff" : "#000";

  // Animate pupils
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const lerp = (start, end, amt) => start + (end - start) * amt;

    const animate = () => {
      [leftEye.current, rightEye.current].forEach((eye) => {
        if (!eye) return;
        const pupil = eye.querySelector(".pupil");
        if (!pupil) return;

        const rect = eye.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const angle = Math.atan2(mouse.current.y - centerY, mouse.current.x - centerX);
        const maxDistance = Math.min(30, rect.width / 6);

        const targetX = Math.cos(angle) * maxDistance;
        const targetY = Math.sin(angle) * maxDistance;

        const style = window.getComputedStyle(pupil);
        const matrix = new DOMMatrixReadOnly(style.transform);
        const currentX = matrix.m41 || 0;
        const currentY = matrix.m42 || 0;

        pupil.style.transform = `translate(${lerp(currentX, targetX, 0.15)}px, ${lerp(currentY, targetY, 0.15)}px)`;
      });

      animationId.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationId.current) cancelAnimationFrame(animationId.current);
    };
  }, []);

  // Update text/icon/border colors inside pupil area
  useEffect(() => {
    const updateColors = () => {
      if (!eyesVisible) return;

      const pupils = [leftEye.current, rightEye.current].map((eye) => {
        if (!eye) return null;
        const rect = eye.getBoundingClientRect();
        return {
          centerX: rect.left + rect.width / 2,
          centerY: rect.top + rect.height / 2,
          radius: rect.width / 2,
        };
      }).filter(Boolean);

      const elements = document.querySelectorAll(".auto-theme, .auto-theme span");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        let inside = pupils.some(({ centerX: cx, centerY: cy, radius }) => {
          const dx = centerX - cx;
          const dy = centerY - cy;
          return Math.sqrt(dx*dx + dy*dy) <= radius;
        });

        const color = inside ? oppositeColor : "var(--text-color)";
        el.style.color = color;

        if (el.style.borderColor) el.style.borderColor = color;
        el.querySelectorAll("svg").forEach(svg => {
          svg.style.fill = color;
          svg.style.stroke = color;
        });
      });
    };

    const interval = setInterval(updateColors, 16);
    return () => clearInterval(interval);
  }, [theme, eyesVisible, oppositeColor]);

  if (!eyesVisible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
      style={{ gap: "2.5rem" }}
    >
      {[leftEye, rightEye].map((ref, idx) => (
        <div
          key={idx}
          ref={ref}
          className="eye rounded-full flex items-center justify-center relative pointer-events-auto"
          style={{
            backgroundColor: normalEyeBg,
            width: "6rem",
            height: "6rem",
          }}
        >
          <div
            className="pupil rounded-full pointer-events-auto"
            style={{
              backgroundColor: normalPupilColor,
              width: "3rem",
              height: "3rem",
            }}
          />
        </div>
      ))}
    </div>
  );
}
