import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Coffee,
  GraduationCap,
  Laptop,
  Trophy,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const INFO_TABS = [
  {
    id: "journey",
    index: "01",
    title: "My Journey",
    subtitle: "Static Markup → AI-Integrated Systems",
    icon: GraduationCap,
    description:
      "Started with a curiosity for how websites work, which led me to dive deep into the MERN stack. Over time, I've evolved from building simple static pages to complex, AI-integrated full-stack applications.",
  },
  {
    id: "philosophy",
    index: "02",
    title: "Code Philosophy",
    subtitle: "Clean, Maintainable & User-First",
    icon: Laptop,
    description:
      "I believe in writing clean, maintainable code that prioritizes user experience. For me, every project is an opportunity to learn something new and push technical boundaries.",
  },
  {
    id: "hobbies",
    index: "03",
    title: "Beyond the Screen",
    subtitle: "Open Source & LLM Research",
    icon: Coffee,
    description:
      "When I'm not debugging or prompting LLMs, I enjoy exploring new tech tools, contributing to open-source, and staying updated with the latest AI research.",
  },
  {
    id: "goals",
    index: "04",
    title: "Future Aspirations",
    subtitle: "AI Agents & Autonomous Workflows",
    icon: Trophy,
    description:
      "I aim to specialize further in AI Agents and Autonomous Systems, creating tools that bridge the gap between human creativity and machine efficiency.",
  },
];

const EXPERIENCE_TIMELINE = [
  {
    company: "CEDCOSS Technologies",
    role: "Full-Stack Developer / Associate Developer",
    period: "June 2026 – Present",
    current: true,
    tech: ["MERN Stack", "Next.js", "RESTful APIs", "Tailwind CSS", "GenAI / RAG"],
    points: [
      "Building and maintaining scalable full-stack web applications using the MERN stack and Next.js.",
      "Designing RESTful APIs, integrating frontend and backend services, and optimizing database queries.",
      "Implementing authentication, role-based access control, and responsive, performance-focused UI components.",
      "Collaborating across teams to integrate Generative AI features and deliver production-ready software.",
    ],
  },
  {
    company: "Travelthrust",
    role: "Full-Stack Developer (Internship)",
    period: "20 Nov 2025 – 20 Apr 2026",
    current: false,
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "RBAC"],
    points: [
      "Developed and maintained full-stack web applications using the MERN stack.",
      "Built RESTful APIs, integrated frontend with backend services, and optimized database queries.",
      "Implemented authentication, role-based access, and responsive UI components.",
      "Collaborated with the team to enhance performance, fix bugs, and deliver production-ready features.",
    ],
  },
];

const CERTIFICATIONS = [
  { name: "MERN Stack Development", org: "Apna College" },
  { name: "Data Structures in Java", org: "Apna College" },
  { name: "GenAI with JavaScript", org: "Chai aur Code" },
];

export default function InteractiveInfo() {
  const [activeTab, setActiveTab] = useState(INFO_TABS[0].id);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const sectionRef = useRef(null);
  const orbRef = useRef(null);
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
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(orbRef.current, {
        yPercent: -30,
        xPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.from(".exp-reveal", {
        y: 32,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeItem = INFO_TABS.find((t) => t.id === activeTab) || INFO_TABS[0];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#070407] text-white py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden border-t border-white/[0.06]"
    >
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[480px] h-[480px] rounded-full bg-rose-600/12 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-20">
        {/* Part A: Real Work Experience & Education */}
        <div>
          <div className="exp-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-crimson border border-rose-500/30 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200">
                  Experience &amp; Credentials
                </span>
              </div>
              <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em]">
                EXPERIENCE <span className="text-crimson-gradient">&amp; GROWTH</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm sm:text-base max-w-md">
              Production engineering internship paired with strong academic fundamentals and GenAI specialization.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Career Timeline: CEDCOSS Technologies + Travelthrust */}
            <div className="exp-reveal lg:col-span-7 relative pl-6 sm:pl-8 space-y-6">
              <div
                aria-hidden="true"
                className="absolute left-2 top-3 bottom-3 w-[2px] bg-gradient-to-b from-rose-500 via-rose-500/40 to-white/10 rounded-full"
              />

              {EXPERIENCE_TIMELINE.map((exp) => (
                <article
                  key={exp.company}
                  className={`relative glass-crimson rounded-3xl p-6 sm:p-8 border transition-colors ${
                    exp.current
                      ? "border-rose-500/40 shadow-[0_20px_60px_rgba(244,63,94,0.12)]"
                      : "border-white/10"
                  }`}
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[33px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[#070407] ${
                      exp.current
                        ? "bg-rose-500 shadow-[0_0_14px_#f43f5e]"
                        : "bg-rose-400/60"
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`p-3 rounded-2xl text-white ${
                          exp.current
                            ? "bg-gradient-to-br from-rose-600 to-pink-500 shadow-[0_10px_28px_rgba(244,63,94,0.35)]"
                            : "bg-white/[0.06] border border-white/10 text-rose-300"
                        }`}
                      >
                        <Briefcase size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-xl sm:text-2xl font-bold text-white">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-rose-300 font-medium mt-0.5">
                          {exp.role}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-200">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed"
                      >
                        <CheckCircle2 size={17} className="text-rose-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.08]">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-rose-100/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Education + Certifications */}
            <div className="exp-reveal lg:col-span-5 flex flex-col gap-6">
              <div className="glass-crimson rounded-3xl p-7 border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-rose-300">
                    <GraduationCap size={15} /> Education
                  </span>
                  <span className="font-mono text-xs text-rose-200 bg-rose-500/15 px-2.5 py-1 rounded-full">
                    9.2 CGPA
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  Bachelor of Computer Applications (BCA)
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  Babu Banarasi Das University • 2023 – 2026
                </p>
                <p className="text-xs text-gray-500 mt-3">
                  XII (CBSE) 82% • X (CBSE) 82%
                </p>
              </div>

              <div className="glass-crimson rounded-3xl p-7 border border-white/10 flex-1">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-rose-300 mb-4">
                  <Award size={15} /> Certifications
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-center justify-between gap-2 text-sm border-b border-white/[0.06] pb-2.5 last:border-none last:pb-0"
                    >
                      <span className="text-gray-200 font-medium">{cert.name}</span>
                      <span className="font-mono text-xs text-rose-300 shrink-0">{cert.org}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Interactive "Tap Into My World" Signal Deck */}
        <div>
          <div className="exp-reveal mb-10 text-center md:text-left">
            <h3 className="font-sans text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-white">
              TAP INTO <span className="text-crimson-gradient">MY WORLD</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              {INFO_TABS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-4 p-5 rounded-2xl text-left transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? "bg-gradient-to-r from-rose-600/25 to-pink-500/10 border-rose-400/60 text-white shadow-[0_14px_40px_rgba(244,63,94,0.18)] lg:translate-x-2"
                        : "glass-crimson border-white/10 text-gray-400 hover:text-white hover:border-rose-400/30"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-rose-600 to-pink-500 text-white"
                            : "bg-white/[0.05] text-rose-400"
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300 block">
                          {item.index} // {item.subtitle}
                        </span>
                        <span className="font-bold text-base sm:text-lg">{item.title}</span>
                      </div>
                    </div>
                    <ArrowRight
                      size={17}
                      className={isActive ? "text-rose-300" : "opacity-35"}
                    />
                  </button>
                );
              })}
            </div>

            <div
              onMouseMove={(e) => {
                if (reducedMotion) return;
                const rect = e.currentTarget.getBoundingClientRect();
                setSpotlight({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
              className="lg:col-span-7 flex min-h-[320px]"
            >
              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeItem.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="glass-crimson w-full rounded-[32px] p-8 sm:p-11 relative overflow-hidden flex flex-col justify-between border border-rose-500/25"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(340px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 63, 94, 0.16), transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-rose-600 to-pink-500 text-white shadow-[0_12px_30px_rgba(244,63,94,0.35)]">
                      <ActiveIcon size={30} />
                    </div>
                    <span className="font-mono text-xs text-rose-300">
                      {activeItem.index} / 04
                    </span>
                  </div>

                  <div className="relative z-10 space-y-3">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-300">
                      {activeItem.subtitle}
                    </p>
                    <h4 className="text-3xl sm:text-4xl font-extrabold text-white">
                      {activeItem.title}
                    </h4>
                    <p className="text-gray-300 text-base sm:text-xl leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
