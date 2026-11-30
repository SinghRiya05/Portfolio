import React, { useRef, useState } from "react";
import { motion as Motion } from "framer-motion";

export default function Card({ name, category, level = "Core" }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 12,
      ry: (x - 0.5) * 12,
      gx: x * 100,
      gy: y * 100,
      hover: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });
  };

  return (
    <Motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.28 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.hover
          ? "transform 0.12s ease-out"
          : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative glass-crimson rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[122px] cursor-default group overflow-hidden border border-white/10 hover:border-rose-400/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hover ? 1 : 0,
          background: `radial-gradient(170px circle at ${tilt.gx}% ${tilt.gy}%, rgba(244, 63, 94, 0.24), transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300/80 group-hover:text-rose-200 transition-colors">
          {category}
        </span>
        <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.85)]" />
      </div>

      <div className="relative z-10">
        <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-rose-200 transition-colors leading-tight">
          {name}
        </h3>
        <span className="font-mono text-[11px] text-gray-400 mt-1 block">
          {level}
        </span>
      </div>
    </Motion.div>
  );
}
