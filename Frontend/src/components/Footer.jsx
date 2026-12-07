import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-[49] bg-[#050305] border-t border-white/[0.08] py-10 px-6 md:px-12 shadow-[0_-18px_50px_rgba(0,0,0,0.8)]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-gray-300 text-sm font-medium">
            Designed &amp; Built with{" "}
            <span className="text-rose-500 animate-pulse inline-block">❤️</span> by{" "}
            <span className="text-rose-300 font-bold">Riya Singh</span>
          </p>
          <p className="font-mono text-xs text-gray-500 mt-1.5">
            © {new Date().getFullYear()} RIYA.CODE — All Rights Reserved.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-crimson border border-white/10 hover:border-rose-400/50 font-mono text-xs uppercase tracking-widest text-rose-200 transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
