import React, { useState, useEffect } from "react";
import { GitBranch, Menu, X, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Experience", to: "experience" },
  { name: "Contact", to: "contact" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (id) => {
    const anchor =
      document.querySelector(`[data-nav-anchor="${id}"]`) ||
      document.getElementById(id);
    if (anchor) {
      const top = anchor.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const isDesktop = window.innerWidth >= 1024;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setScrolled(y > 40);
      setShowNav(!isDesktop || reduced || y > window.innerHeight * 0.65);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      const scrollPos = y + 140;
      let current = "home";
      for (const link of NAV_LINKS) {
        const anchor = document.querySelector(`[data-nav-anchor="${link.to}"]`);
        if (anchor) {
          const anchorTop = anchor.getBoundingClientRect().top + y;
          if (scrollPos >= anchorTop) {
            current = link.to;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        showNav
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-4 pointer-events-none"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative w-full transition-all duration-500 ${
          scrolled
            ? "py-3.5 bg-[#080508]/85 backdrop-blur-xl border-b border-rose-500/15 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12 gap-4">
          {/* Logo matching reference </> RIYA.CODE */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <span className="font-mono text-xl font-extrabold text-crimson-gradient group-hover:scale-110 transition-transform">
              &lt;/&gt;
            </span>
            <span className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-white">
              RIYA<span className="text-rose-400">.CODE</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.to;
              return (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => scrollToSection(link.to)}
                  className={`cursor-pointer hover:text-white transition-colors duration-300 relative py-1.5 group ${
                    isActive ? "!text-rose-300 nav-active-dot" : ""
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-rose-500 to-pink-400 transition-all duration-300 group-hover:w-full rounded-full" />
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/resume")}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-crimson border border-white/20 hover:border-rose-400/60 text-xs font-semibold text-white hover:text-rose-200 transition-all cursor-pointer"
            >
              <Download size={14} className="text-rose-400" />
              <span>Resume</span>
            </button>

            <a
              href="https://github.com/SinghRiya05/Portfolio.git"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio Repository"
              className="p-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/50 text-gray-200 hover:text-rose-300 transition-colors"
            >
              <GitBranch size={16} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 rounded-xl glass-crimson border border-white/10 text-white cursor-pointer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-rose-600 via-rose-400 to-pink-300 origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </nav>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 bg-[#080508]/95 backdrop-blur-2xl z-[-1] flex flex-col justify-between px-8 pt-28 pb-12 transition-all duration-500 lg:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-4">
          {NAV_LINKS.map((link, idx) => (
            <button
              key={link.to}
              type="button"
              onClick={() => {
                setOpen(false);
                scrollToSection(link.to);
              }}
              className="flex items-baseline gap-4 py-2.5 border-b border-white/[0.06] text-2xl sm:text-3xl font-bold text-white hover:text-rose-300 transition-colors cursor-pointer text-left"
            >
              <span className="font-mono text-xs text-rose-400">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{link.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setOpen(false);
            navigate("/resume");
          }}
          className="w-full py-3.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download size={17} />
          <span>View / Download Resume</span>
        </button>
      </div>
    </header>
  );
}
