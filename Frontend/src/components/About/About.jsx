import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Linkedin,
  Twitter,
  Sparkles,
  Code2,
  BrainCircuit,
  Rocket,
  Wand2,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STORY_CARDS = [
  {
    index: "01",
    title: "Who I Am",
    content:
      "I'm Riya Singh, a passionate Full-Stack Developer and AI Enthusiast. I bridge the gap between robust backend logic and stunning frontend experiences.",
    icon: Code2,
    tag: "Core Identity",
    span: "sm:col-span-2",
  },
  {
    index: "02",
    title: "Tech Stack",
    content:
      "Expertise in MERN Stack, building scalable web architectures with a focus on performance and usability.",
    icon: BrainCircuit,
    tag: "Architecture",
    span: "sm:col-span-1",
  },
  {
    index: "03",
    title: "AI Integration",
    content:
      "Deeply interested in Generative AI, RAG systems, and AI Agents. I love making apps 'smarter'.",
    icon: Sparkles,
    tag: "Intelligence",
    span: "sm:col-span-1",
  },
  {
    index: "04",
    title: "My Mission",
    content:
      "To build software that doesn't just work, but delights users and solves real-world problems effectively.",
    icon: Rocket,
    tag: "Purpose",
    span: "sm:col-span-1",
  },
  {
    index: "05",
    title: "Fun Fact",
    content:
      "I once built an AI persona that simulates a famous educator's teaching style!",
    icon: Wand2,
    tag: "Experiment",
    span: "sm:col-span-1",
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const bgWatermarkRef = useRef(null);
  const introCardRef = useRef(null);
  const progressRailRef = useRef(null);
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
      // Horizontal background watermark parallax
      gsap.to(bgWatermarkRef.current, {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      // Left sticky card subtle parallax entrance
      gsap.from(introCardRef.current, {
        y: 32,
        duration: 0.85,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: introCardRef.current,
          start: "top 88%",
          once: true,
        },
      });

      // Vertical storytelling progress rail
      gsap.fromTo(
        progressRailRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-story-grid",
            start: "top 80%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      // Staggered card reveals + subtle 3D depth parallax on right column
      gsap.from(".about-reveal", {
        y: 34,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".about-story-grid",
          start: "top 88%",
          once: true,
        },
      });

      gsap.to(".about-story-grid", {
        y: -45,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen bg-[#080508] text-white py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Clean crimson ambient glow (no noisy grid/watermark clutter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 w-[520px] h-[520px] rounded-full bg-rose-600/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 w-[420px] h-[420px] rounded-full bg-rose-500/8 blur-[140px]"
      />

      <div ref={bgWatermarkRef} className="hidden" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-crimson border border-rose-500/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200">
                02 // Story &amp; Vision
              </span>
            </div>
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.04]">
              ABOUT ME{" "}
              <span className="text-crimson-gradient">&amp; MY JOURNEY</span>
            </h2>
          </div>

          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            Driven by curiosity—from mastering React interfaces to engineering intelligent MERN &amp; Generative AI systems.
          </p>
        </div>

        {/* Two-Column Storytelling Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Identity & Bio Card (No SVG Portrait) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              ref={introCardRef}
              className="relative rounded-[28px] overflow-hidden glass-crimson border border-rose-500/25 p-7 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.7)] space-y-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-rose-600/20 blur-[90px]"
              />

              {/* Top Code-Identity Header */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-xs font-semibold text-rose-200">
                  <Sparkles size={12} className="text-rose-400" />
                  <span>Digital Creator</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-rose-400">
                  <Terminal size={18} />
                </div>
              </div>

              {/* Stylized Code Snippet Accent */}
              <div className="relative z-10 rounded-2xl bg-[#050305]/90 border border-rose-500/20 p-4 font-mono text-xs text-gray-300 space-y-1.5">
                <div className="flex items-center gap-2 text-rose-400">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>developer.profile</span>
                </div>
                <p className="text-gray-400">
                  role: <span className="text-rose-200">&quot;Full-Stack &amp; GenAI&quot;</span>,
                </p>
                <p className="text-gray-400">
                  stack: <span className="text-rose-200">[&quot;MERN&quot;, &quot;Next.js&quot;, &quot;RAG&quot;, &quot;Agents&quot;]</span>,
                </p>
                <p className="text-gray-400">
                  focus: <span className="text-rose-300">&quot;Scalable &amp; Smart Software&quot;</span>
                </p>
              </div>

              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  A Bit More About Me
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  I’m a{" "}
                  <span className="text-rose-400 font-semibold">MERN stack developer</span>{" "}
                  who thrives on solving complex challenges through clean code and innovative design.
                  My journey in tech is driven by an insatiable curiosity—from mastering the intricacies of React to exploring the cutting edge of{" "}
                  <span className="text-rose-300 font-semibold">Generative AI</span>.
                </p>

                <p className="text-gray-400 text-sm leading-relaxed">
                  When I&apos;m not coding, you&apos;ll find me experimenting with new AI tools or contributing to the tech community.
                </p>
              </div>

              {/* Social Links */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-gray-400">
                  Connect
                </span>
                <div className="flex gap-2.5">
                  <a
                    href="https://github.com/SinghRiya05"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:bg-rose-500/20 text-gray-200 transition-all"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/riya05singh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:bg-rose-500/20 text-gray-200 transition-all"
                  >
                    <Linkedin size={17} />
                  </a>
                  <a
                    href="https://x.com/RiyaRajput89506"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:bg-rose-500/20 text-gray-200 transition-all"
                  >
                    <Twitter size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Storytelling Grid with Scrubbed Progress Rail */}
          <div className="lg:col-span-7 about-story-grid relative pl-6 sm:pl-9">
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/10 rounded-full overflow-hidden"
            >
              <div
                ref={progressRailRef}
                className="w-full h-full bg-gradient-to-b from-rose-500 via-pink-400 to-rose-300 origin-top"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {STORY_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.index}
                    className={`about-reveal ${card.span} glass-crimson rounded-3xl p-6 sm:p-7 relative overflow-hidden group hover:border-rose-400/45 transition-all duration-500`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-rose-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative z-10 flex flex-col h-full justify-between gap-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rose-300 bg-rose-500/10 border border-rose-500/25 px-3 py-1 rounded-full">
                          {card.index} // {card.tag}
                        </span>
                        <div className="p-2.5 rounded-xl bg-white/[0.05] text-rose-400 group-hover:scale-110 transition-transform">
                          <Icon size={20} />
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-rose-200 transition-colors flex items-center justify-between">
                          <span>{card.title}</span>
                          <ArrowUpRight
                            size={18}
                            className="text-rose-400/60 group-hover:text-rose-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          />
                        </h4>
                        <p className="text-gray-300/90 text-sm sm:text-base leading-relaxed">
                          {card.content}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
