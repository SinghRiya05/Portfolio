import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "./Card";
import { StickyStackSection } from "../ui/StickyStackSection";

gsap.registerPlugin(ScrollTrigger);

const SKILLS_DATA = [
  { category: "Frontend", name: "HTML", level: "Semantic Markup" },
  { category: "Frontend", name: "CSS", level: "Responsive & Motion" },
  { category: "Frontend", name: "JavaScript (ES6+)", level: "Async & Modern JS" },
  { category: "Frontend", name: "React.js", level: "SPA & Hooks" },
  { category: "Frontend", name: "Next.js", level: "Full-Stack SSR" },
  { category: "Frontend", name: "Tailwind CSS", level: "Design Systems" },
  { category: "Frontend", name: "Redux Toolkit", level: "State Architecture" },

  { category: "Backend / DB", name: "Node.js", level: "Runtime & Services" },
  { category: "Backend / DB", name: "Express.js", level: "RESTful APIs & RBAC" },
  { category: "Backend / DB", name: "MongoDB", level: "Aggregation & Indexing" },
  { category: "Backend / DB", name: "MySQL", level: "Relational Schemas" },
  { category: "Backend / DB", name: "Redis", level: "Caching & Pub/Sub" },

  { category: "Generative AI", name: "LLMs", level: "Context Orchestration" },
  { category: "Generative AI", name: "RAG", level: "Semantic Retrieval" },
  { category: "Generative AI", name: "AI Agents", level: "Autonomous Workflows" },
  { category: "Generative AI", name: "Prompt Engineering", level: "Structured Reasoning" },
  { category: "Generative AI", name: "Vector Databases", level: "Qdrant & Embeddings" },

  { category: "Tools & Others", name: "Git & GitHub", level: "Version Control" },
  { category: "Tools & Others", name: "Postman", level: "API Testing" },
  { category: "Tools & Others", name: "VS Code", level: "Developer Workflow" },
  { category: "Tools & Others", name: "Socket.io", level: "Real-Time Streams" },
  { category: "Tools & Others", name: "Docker", level: "Containerized Apps" },
  { category: "Tools & Others", name: "Java", level: "DSA & Problem Solving" },
];

const CATEGORIES = ["All", "Frontend", "Backend / DB", "Generative AI", "Tools & Others"];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const sectionRef = useRef(null);
  const trackTopRef = useRef(null);
  const trackBotRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === "All") return SKILLS_DATA;
    return SKILLS_DATA.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(trackTopRef.current, {
        xPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(trackBotRef.current, {
        xPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const marqueeA = ["REACT.JS", "NEXT.JS", "NODE.JS", "MONGODB", "LANGCHAIN", "QDRANT", "AI AGENTS", "SOCKET.IO"];
  const marqueeB = ["GENERATIVE AI", "RAG PIPELINES", "EXPRESS.JS", "TAILWIND CSS", "REDIS", "DOCKER", "JAVA DSA"];

  return (
    <StickyStackSection
      id="skills"
      zIndex={30}
      className="bg-[#080508] text-white py-28 md:py-36 overflow-x-clip"
    >
      <div ref={sectionRef} className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-grid opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[680px] h-[400px] rounded-full bg-rose-600/12 blur-[150px]"
      />

      {/* Dual-Direction Parallax Marquee */}
      <div aria-hidden="true" className="mb-14 md:mb-18 space-y-2 select-none overflow-hidden opacity-80">
        <div ref={trackTopRef} className="w-max flex">
          <div className="flex items-center gap-8 whitespace-nowrap">
            {[...marqueeA, ...marqueeA].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-stroke flex items-center gap-8"
              >
                <span>{word}</span>
                <span className="w-2 h-2 rounded-full bg-rose-500/60" />
              </span>
            ))}
          </div>
        </div>

        <div ref={trackBotRef} className="w-max flex -ml-32">
          <div className="flex items-center gap-8 whitespace-nowrap">
            {[...marqueeB, ...marqueeB].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-stroke opacity-65 flex items-center gap-8"
              >
                <span>{word}</span>
                <span className="w-2 h-2 rounded-full bg-pink-400/50" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-crimson border border-rose-500/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200">
                03 // Technical Arsenal
              </span>
            </div>
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em]">
              TECHNICAL <span className="text-crimson-gradient">ARSENAL</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills"
            className="flex flex-wrap gap-2 glass-crimson border border-white/10 p-1.5 rounded-2xl"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    active ? "text-white font-bold" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <Motion.span
                      layoutId="crimsonSkillTab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 shadow-[0_0_24px_rgba(244,63,94,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <Motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <Card
                key={skill.name}
                name={skill.name}
                category={skill.category}
                level={skill.level}
              />
            ))}
          </AnimatePresence>
        </Motion.div>
      </div>
      </div>
    </StickyStackSection>
  );
}
