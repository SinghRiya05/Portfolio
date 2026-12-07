import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Globe,
} from "lucide-react";
import { images } from "../../assets/image";
import { StickyStackSection } from "../ui/StickyStackSection";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS_DATA = [
  {
    index: "01",
    title: "Student Nexus – Academic Networking Platform",
    tagline: "Multi-Role Campus Ecosystem • Real-Time + AI",
    domain: "factglint.com",
    description:
      "A comprehensive university networking platform connecting students, alumni, and teachers within a single digital ecosystem—enabling real-time messaging, resource sharing, and dynamic social feeds.",
    image: images.nexus,
    demoLink: "https://factglint.com/",
    tech: ["Next.js", "React", "Redux Toolkit", "Node.js", "MongoDB", "Socket.io", "Redis", "Docker", "OpenAI"],
    highlights: [
      "Multi-role JWT authentication & role-based access control (Student, Alumni, Teacher).",
      "Real-time chat, live notifications, and social feed via Socket.io + Cloudinary.",
      "Scalable backend with debounced global search and OpenAI-powered features.",
    ],
  },
  {
    index: "02",
    title: "Knowtify AI Assistant",
    tagline: "Semantic RAG Engine • Multi-Source Retrieval",
    domain: "knowtify-plum.vercel.app",
    description:
      "An AI-powered Retrieval-Augmented Generation (RAG) assistant delivering context-aware conversations by retrieving knowledge across PDFs, YouTube transcripts, raw text, and website URLs.",
    image: images.knowtify,
    gitHub: "https://github.com/SinghRiya05/NoteAI",
    demoLink: "https://knowtify-plum.vercel.app/",
    tech: ["React.js", "Node.js", "OpenAI", "LangChain", "Qdrant Vector DB", "JWT", "Tailwind CSS"],
    highlights: [
      "Semantic retrieval using LangChain + Qdrant supporting text, PDFs, YouTube, and URLs.",
      "Scalable Node.js backend paired with a responsive React + Tailwind CSS UI.",
      "Secure JWT-based authentication for isolated user access control.",
    ],
  },
  {
    index: "03",
    title: "MERN Blog-Space",
    tagline: "Full-Stack Publishing • Community Platform",
    domain: "blog-application-tau-steel.vercel.app",
    description:
      "A modern full-stack blogging platform crafted for effortless publishing, secure authentication, engaging reading interfaces, and seamless community content exploration.",
    image: images.blog,
    demoLink: "https://blog-application-tau-steel.vercel.app/",
    gitHub: "https://github.com/SinghRiya05/Blog_Application.git",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "Tailwind CSS"],
    highlights: [
      "Full-stack REST APIs for article creation, rich reading, and community interaction.",
      "Protected user sessions with JWT authentication and clean state management.",
      "Responsive editorial layout tuned for fast, distraction-free reading.",
    ],
  },
];

export default function Project() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-chapter").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        if (!reducedMotion) {
          gsap.from(el, {
            y: 30,
            duration: 0.75,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeProject = PROJECTS_DATA[activeIndex] || PROJECTS_DATA[0];

  const handlePreviewMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  return (
    <StickyStackSection
      id="projects"
      zIndex={40}
      className="bg-[#070407] text-white py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-20 overflow-x-clip"
    >
      <div ref={sectionRef} className="relative">
      {/* Subtle ambient crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-0 w-[520px] h-[520px] rounded-full bg-rose-600/12 blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-crimson border border-rose-500/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200">
                04 // Featured Work
              </span>
            </div>
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em]">
              CRAFTED WITH <span className="text-crimson-gradient">PASSION</span>
            </h2>
          </div>

          <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
            A curated showcase of full-stack MERN platforms and Generative AI systems built from concept to production.
          </p>
        </div>

        {/* Sticky Split Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Clean Scrolling Project Chapters */}
          <div className="lg:col-span-6 space-y-10 lg:space-y-20">
            {PROJECTS_DATA.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={project.index}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`project-chapter rounded-3xl p-6 sm:p-8 transition-all duration-500 border ${
                    isActive
                      ? "glass-crimson border-rose-500/45 shadow-[0_24px_70px_rgba(244,63,94,0.12)]"
                      : "bg-white/[0.02] border-white/[0.07] lg:opacity-65 hover:opacity-100"
                  }`}
                >
                  {/* Mobile / Tablet Inline Preview Image */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="lg:hidden relative h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-white/10 cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080508]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono text-[11px] px-3 py-1 rounded-full bg-[#080508]/80 border border-rose-500/30 text-rose-200">
                      {project.domain}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-rose-300">
                      {project.index} // {project.tagline}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-gray-300/90 text-sm sm:text-base leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400"
                      >
                        <ArrowUpRight size={15} className="text-rose-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-rose-100/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold text-sm shadow-[0_10px_28px_rgba(244,63,94,0.35)] hover:shadow-[0_14px_36px_rgba(244,63,94,0.55)] transition-all"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.gitHub && (
                      <a
                        href={project.gitHub}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CODE"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#080508] text-white font-semibold text-sm transition-all"
                      >
                        <Github size={15} />
                        <span>Source</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto font-mono text-xs uppercase tracking-widest text-rose-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Case Study →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky 3D-Tilt Browser Preview Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28 space-y-5">
            <div
              onMouseMove={handlePreviewMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              onClick={() => setSelectedProject(activeProject)}
              data-cursor="CASE"
              style={{
                transform: reducedMotion
                  ? "none"
                  : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 0.22s ease-out",
              }}
              className="glass-crimson rounded-[28px] border border-rose-500/30 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)] cursor-pointer group"
            >
              {/* Sleek Browser Chrome */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0b0609] border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-400/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-gray-300">
                  <Globe size={12} className="text-rose-400" />
                  <span>{activeProject.domain}</span>
                </div>
                <span className="font-mono text-[11px] text-rose-300">
                  {activeProject.index} / 03
                </span>
              </div>

              {/* Animated Screenshot Viewport */}
              <div className="relative aspect-[16/10] bg-[#050305] overflow-hidden">
                <AnimatePresence mode="wait">
                  <Motion.img
                    key={activeProject.index}
                    src={activeProject.image}
                    alt={activeProject.title}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080508]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300">
                      {activeProject.tagline}
                    </p>
                    <p className="font-bold text-lg text-white truncate">
                      {activeProject.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080508]/85 border border-rose-500/35 font-mono text-[11px] text-rose-200 shrink-0">
                    <Layers size={13} className="text-rose-400" /> Inspect
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Project Switcher Dots */}
            <div className="flex items-center justify-center gap-2.5">
              {PROJECTS_DATA.map((p, idx) => (
                <button
                  key={p.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                    idx === activeIndex
                      ? "bg-rose-500/20 border-rose-400/60 text-rose-200"
                      : "bg-white/[0.03] border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {p.index}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
              >
            <Motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-crimson bg-[#0b0609]/95 max-w-3xl w-full rounded-[32px] overflow-hidden border border-rose-500/35 shadow-[0_30px_100px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-56 sm:h-72 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0609] via-[#0b0609]/45 to-transparent" />
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2.5 rounded-full bg-[#080508]/85 text-white hover:text-rose-300 border border-white/15 cursor-pointer"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-rose-300">
                    Case Study {selectedProject.index} • {selectedProject.tagline}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-gray-300 text-base leading-relaxed">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-rose-300 mb-3">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-gray-300">
                        <CheckCircle2 size={17} className="text-rose-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-gray-400 mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-rose-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                  {selectedProject.demoLink && (
                    <a
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold text-sm"
                    >
                      <ExternalLink size={16} /> Launch Live Site
                    </a>
                  )}
                  {selectedProject.gitHub && (
                    <a
                      href={selectedProject.gitHub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.05] text-white font-semibold text-sm hover:bg-white hover:text-[#080508] transition-colors"
                    >
                      <Github size={16} /> View Source
                    </a>
                  )}
                </div>
              </div>
            </Motion.div>
              </Motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
      </div>
    </StickyStackSection>
  );
}
