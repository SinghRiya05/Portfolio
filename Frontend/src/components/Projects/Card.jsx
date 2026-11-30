import React, { useRef, useState } from "react";
import { ExternalLink, Github, ArrowUpRight, Layers } from "lucide-react";

export default function Card({
  index,
  title,
  tagline,
  description,
  demoLink,
  gitHub,
  image,
  tech = [],
  highlights = [],
  onInspect,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.active
          ? "transform 0.14s ease-out"
          : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="project-card relative glass-crimson rounded-[32px] overflow-hidden border border-white/10 hover:border-rose-400/50 transition-colors duration-500 flex flex-col lg:flex-row h-full shadow-[0_30px_90px_rgba(0,0,0,0.68)] group"
    >
      {/* Dynamic crimson spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${tilt.gx}% ${tilt.gy}%, rgba(244, 63, 94, 0.16), transparent 65%)`,
        }}
      />

      {/* Image Side */}
      <div
        onClick={onInspect}
        data-cursor="CASE"
        className="relative lg:w-[52%] min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden bg-[#050305] cursor-pointer"
      >
        <img
          src={image}
          alt={title}
          className="project-parallax-img w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080508] via-[#080508]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#080508]/25 lg:to-[#0c0609]" />

        <div className="absolute top-5 left-5">
          <span className="font-mono text-xs uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full bg-[#080508]/85 backdrop-blur-md border border-rose-500/35 text-rose-200">
            PROJECT {index}
          </span>
        </div>

        <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#080508]/85 backdrop-blur-md border border-white/10 font-mono text-xs text-gray-200 group-hover:border-rose-400/45 transition-colors">
          <Layers size={14} className="text-rose-400" />
          <span>Click for Architecture Brief</span>
        </div>
      </div>

      {/* Content Side */}
      <div className="relative z-10 lg:w-[48%] p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-300 mb-2">
            {tagline}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-rose-200 transition-colors leading-tight mb-4">
            {title}
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
            {description}
          </p>

          {highlights.length > 0 && (
            <ul className="space-y-2 mb-6">
              {highlights.slice(0, 2).map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs sm:text-sm text-gray-400"
                >
                  <ArrowUpRight size={15} className="text-rose-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2">
            {tech.map((item) => (
              <span
                key={item}
                className="font-mono text-[11px] px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-rose-100/90"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LIVE"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold text-sm shadow-[0_10px_28px_rgba(244,63,94,0.35)] hover:shadow-[0_14px_36px_rgba(244,63,94,0.55)] transition-all"
            >
              <ExternalLink size={16} />
              <span>Live</span>
            </a>
          )}

          {gitHub && (
            <a
              href={gitHub}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CODE"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#080508] text-white font-semibold text-sm transition-all"
            >
              <Github size={16} />
              <span>Source</span>
            </a>
          )}

          <button
            type="button"
            onClick={onInspect}
            className="ml-auto font-mono text-xs uppercase tracking-widest text-rose-300 hover:text-white transition-colors cursor-pointer"
          >
            Deep Dive →
          </button>
        </div>
      </div>
    </article>
  );
}
