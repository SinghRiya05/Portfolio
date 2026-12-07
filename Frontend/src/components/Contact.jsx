import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Mail,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  Twitter,
  FileText,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StickyStackSection } from "./ui/StickyStackSection";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "riyasingh969641@gmail.com";

export default function Contact() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const bgWatermarkRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sentFeedback, setSentFeedback] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(bgWatermarkRef.current, {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.from(".contact-reveal", {
        y: 32,
        duration: 0.8,
        stagger: 0.08,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Hi Riya,\n\n${form.message}\n\nBest,\n${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSentFeedback(true);
    setTimeout(() => setSentFeedback(false), 3000);
  };

  return (
    <StickyStackSection
      id="contact"
      zIndex={48}
      className="bg-[#080508] text-white py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-20 overflow-x-clip"
    >
      <div ref={sectionRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[760px] h-[420px] rounded-full bg-gradient-to-t from-rose-600/18 via-pink-500/8 to-transparent blur-[150px]"
      />

      <div ref={bgWatermarkRef} className="hidden" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left CTA Column */}
        <div className="lg:col-span-6 space-y-7">
          <div className="contact-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-crimson border border-rose-500/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-200">
                05 // Initiate Transmission
              </span>
            </div>
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02]">
              LET&apos;S CREATE <br />
              SOMETHING{" "}
              <span className="text-crimson-gradient">UNFORGETTABLE</span>
            </h2>
          </div>

          <p className="contact-reveal text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed">
            Open to Full-Stack MERN, SDE, and Generative AI engineering roles or ambitious product collaborations.
          </p>

          {/* Direct Email & Copy */}
          <div className="contact-reveal glass-crimson rounded-3xl p-5 sm:p-6 border border-rose-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-600 to-pink-500 text-white shrink-0 shadow-[0_10px_28px_rgba(244,63,94,0.35)]">
                <Mail size={21} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400 block">
                  Direct Inbox
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-mono text-sm sm:text-base text-white hover:text-rose-300 transition-colors truncate block"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-rose-500 hover:text-white border border-white/15 font-mono text-xs uppercase tracking-widest text-rose-200 transition-colors cursor-pointer shrink-0"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? "Copied" : "Copy Email"}</span>
            </button>
          </div>

          {/* Location + Socials */}
          <div className="contact-reveal grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-crimson rounded-2xl p-5 border border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-rose-300">
                <MapPin size={14} /> Base Station
              </div>
              <p className="font-bold text-lg text-white">Lucknow, Uttar Pradesh</p>
              <p className="font-mono text-xs text-gray-400 flex items-center gap-1.5">
                <Clock size={12} className="text-rose-400" /> Local Time: {istTime || "IST"}
              </p>
            </div>

            <div className="glass-crimson rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-rose-300">
                Social Channels
              </span>
              <div className="flex items-center gap-2.5 mt-3">
                <a
                  href="https://github.com/SinghRiya05"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-full bg-white/[0.05] hover:bg-rose-500 text-gray-200 hover:text-white border border-white/10 transition-colors"
                >
                  <Github size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/riya05singh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-full bg-white/[0.05] hover:bg-rose-500 text-gray-200 hover:text-white border border-white/10 transition-colors"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href="https://x.com/RiyaRajput89506"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="p-2.5 rounded-full bg-white/[0.05] hover:bg-rose-500 text-gray-200 hover:text-white border border-white/10 transition-colors"
                >
                  <Twitter size={17} />
                </a>
                <button
                  type="button"
                  onClick={() => navigate("/resume")}
                  className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-500/15 border border-rose-500/35 font-mono text-xs text-rose-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                >
                  <FileText size={13} /> Resume <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Quick Dispatch Form */}
        <div className="lg:col-span-6 contact-reveal">
          <form
            onSubmit={handleComposeSubmit}
            className="glass-crimson rounded-[32px] p-7 sm:p-10 border border-rose-500/20 space-y-5 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-rose-300">
                Quick Dispatch
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-rose-300">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                Ready to Reply
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-widest text-gray-400 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl bg-[#050305]/85 border border-white/10 focus:border-rose-400/70 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-600 transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-widest text-gray-400 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl bg-[#050305]/85 border border-white/10 focus:border-rose-400/70 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-widest text-gray-400 mb-2"
              >
                Project or Role Details
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the product, team, or AI system you want to build..."
                className="w-full rounded-xl bg-[#050305]/85 border border-white/10 focus:border-rose-400/70 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-gray-600 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 text-white font-bold text-sm shadow-[0_10px_32px_rgba(244,63,94,0.4)] hover:shadow-[0_14px_42px_rgba(244,63,94,0.6)] transition-all cursor-pointer"
              >
                <Send size={16} />
                <span>{sentFeedback ? "Opening Mail Client..." : "Send Message"}</span>
              </button>

              <span className="font-mono text-[11px] text-gray-500">
                Opens pre-addressed email to Riya
              </span>
            </div>
          </form>
        </div>
      </div>
      </div>
    </StickyStackSection>
  );
}
