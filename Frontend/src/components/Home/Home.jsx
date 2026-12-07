import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { ArrowRight, FileText, Github, Linkedin, Twitter } from "lucide-react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const navigate = useNavigate();
  const outerRef = useRef(null);
  const pinRef = useRef(null);
  const sentinelRef = useRef(null);
  const laptopFrameRef = useRef(null);
  const scrollCueRef = useRef(null);
  const heroContentRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress: exitProgress } = useScroll({
    target: sentinelRef,
    offset: ["start end", "start start"],
  });

  const depthScale = useTransform(exitProgress, [0, 1], [1, 0.955]);
  const depthOpacity = useTransform(exitProgress, [0, 1], [1, 0.45]);
  const depthY = useTransform(exitProgress, [0, 1], [0, -18]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const outerEl = outerRef.current;
    if (!outerEl || reducedMotion) return;

    const mm = gsap.matchMedia();

    // Desktop: Sticky Hero scales seamlessly from inside the laptop screen -> full viewport
    mm.add("(min-width: 1024px)", () => {
      gsap.set(laptopFrameRef.current, { scale: 1, opacity: 1 });
      gsap.set(heroContentRef.current, { scale: 0.54, y: -16 });
      gsap.set(scrollCueRef.current, { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerEl,
          scrub: 0.65,
          start: "top top",
          end: "+=1150",
        },
      });

      tl.to(scrollCueRef.current, { opacity: 0, y: 14, duration: 0.18, ease: "power2.out" }, 0)
        // Outer laptop bezel + keyboard zooms past viewport and fades cleanly
        .to(
          laptopFrameRef.current,
          {
            scale: 2.35,
            opacity: 0,
            duration: 0.72,
            ease: "power2.inOut",
          },
          0
        )
        // Single crisp Hero content scales smoothly from laptop-screen size to 1:1 full viewport
        .to(
          heroContentRef.current,
          {
            scale: 1,
            y: 0,
            duration: 0.78,
            ease: "power2.inOut",
          },
          0
        )
        // Brief settle before releasing into About
        .to({}, { duration: 0.18 });
    });

    // Mobile / Tablet: Normal 1:1 scale
    mm.add("(max-width: 1023px)", () => {
      gsap.set(heroContentRef.current, { scale: 1, y: 0 });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const scrollToProjects = () => {
    const anchor =
      document.querySelector('[data-nav-anchor="projects"]') ||
      document.getElementById("projects");
    if (anchor) {
      const top = anchor.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <span
        data-nav-anchor="home"
        aria-hidden="true"
        className="block h-0 w-0 pointer-events-none"
      />
      <div
        ref={outerRef}
        className={`relative z-10 ${
          reducedMotion ? "" : "lg:h-[calc(100vh+1150px)]"
        }`}
      >
        <section
          id="home"
          ref={pinRef}
          className={`${
            reducedMotion ? "relative" : "sticky top-0"
          } min-h-screen overflow-hidden bg-[#080508] flex items-center justify-center`}
        >
      {/* Subtle Obsidian + Crimson Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-grid opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full bg-rose-600/20 blur-[160px]"
      />

      {/* Desktop Only: Clean Laptop Bezel & Base framing the Hero Content */}
      {!reducedMotion && (
        <div
          ref={laptopFrameRef}
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center justify-center pointer-events-none absolute inset-0 z-10 will-change-transform"
        >
          {/* Laptop Screen Bezel */}
          <div className="w-[640px] xl:w-[740px] aspect-[16/10] rounded-t-3xl bg-gradient-to-b from-[#200f15] to-[#0e0609] border border-rose-400/35 p-3.5 shadow-[0_30px_100px_rgba(244,63,94,0.22)]">
            <div className="w-full h-full rounded-2xl bg-[#080508]/95 border border-rose-500/20" />
          </div>

          {/* Laptop Keyboard Base */}
          <div className="w-[720px] xl:w-[830px] h-5 rounded-b-2xl bg-gradient-to-b from-[#28121a] to-[#10070a] border-x border-b border-rose-500/30 shadow-[0_30px_70px_rgba(0,0,0,0.9)] flex items-center justify-center">
            <div className="w-24 h-1 rounded-full bg-rose-400/35" />
          </div>

          {/* Soft Desk Reflection */}
          <div className="w-[540px] h-8 rounded-full bg-rose-600/20 blur-2xl -mt-2" />
        </div>
      )}

      {/* Single Crisp Hero Content (Zero Overlap — Scales from inside the laptop to full viewport) */}
      <Motion.div
        style={
          reducedMotion
            ? undefined
            : {
                scale: depthScale,
                opacity: depthOpacity,
                y: depthY,
                transformOrigin: "center bottom",
                willChange: "transform, opacity",
              }
        }
        className="relative z-20 w-full"
      >
        <div
          ref={heroContentRef}
          className="relative z-20 w-full flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-20 will-change-transform"
        >
        <div className="max-w-5xl mx-auto w-full text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-crimson border border-rose-500/30">
            <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
            <span className="text-xs font-medium tracking-wide text-rose-100">
              Full-Stack Developer &amp; GenAI Engineer
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
              Hi There! <span className="inline-block animate-bounce ml-1">👋</span>
            </h1>
            <h2 className="font-sans text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
              I&apos;m <span className="text-crimson-gradient">Riya Singh</span>
            </h2>
          </div>

          <div className="text-lg sm:text-2xl text-gray-300 font-medium h-9 flex items-center justify-center">
            <Typewriter
              words={[
                "MERN Stack Developer",
                "Generative AI Enthusiast",
                "AI Agent Builder",
                "Creative Problem Solver",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={65}
              deleteSpeed={42}
              delaySpeed={1500}
            />
          </div>

          <p className="text-gray-300/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Crafting scalable <span className="text-white font-semibold">MERN &amp; Next.js</span> applications
            powered by <span className="text-rose-300 font-semibold">RAG pipelines, LLMs, and AI Agents</span>
            — blending clean engineering with immersive interfaces.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 text-white font-bold text-sm sm:text-base shadow-[0_10px_35px_rgba(244,63,94,0.45)] hover:shadow-[0_14px_45px_rgba(244,63,94,0.7)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/resume")}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full glass-crimson border border-rose-500/35 text-rose-100 hover:bg-rose-500/15 hover:border-rose-400 transition-all transform hover:-translate-y-0.5 font-semibold text-sm sm:text-base cursor-pointer"
            >
              <FileText size={17} className="text-rose-400" />
              <span>View Resume</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 pt-3">
            <a
              href="https://github.com/SinghRiya05"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:text-rose-300 text-gray-300 transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/riya05singh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:text-rose-300 text-gray-300 transition-colors"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="https://x.com/RiyaRajput89506"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/60 hover:text-rose-300 text-gray-300 transition-colors"
            >
              <Twitter size={17} />
            </a>
          </div>
        </div>
        </div>
      </Motion.div>

      {/* Minimal Scroll Cue at Bottom */}
      {!reducedMotion && (
        <div
          ref={scrollCueRef}
          className="hidden lg:flex flex-col items-center gap-2.5 absolute bottom-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        >
          <span className="w-5 h-8 rounded-full border border-rose-400/45 flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-rose-400 animate-bounce" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-rose-200/80">
            Scroll to Enter
          </span>
        </div>
      )}
        </section>
      </div>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="h-0 w-full pointer-events-none"
      />
    </>
  );
}
