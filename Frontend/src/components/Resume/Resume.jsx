import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, FileText } from "lucide-react";
import Footer from "../Footer";

export default function Resume() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#080508] text-white flex flex-col justify-between">
      <div className="max-w-6xl w-full mx-auto px-6 md:px-12 py-10">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 glass-crimson rounded-2xl p-4 sm:p-5 border border-rose-500/20">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-rose-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Portfolio
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-gray-400">
              <FileText size={14} className="text-rose-400" />
              Riya Singh — Resume
            </span>
            <a
              href="/resume.pdf"
              download="Riya_Singh_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold text-xs sm:text-sm shadow-[0_10px_28px_rgba(244,63,94,0.35)] hover:shadow-[0_14px_34px_rgba(244,63,94,0.55)] transition-all"
            >
              <Download size={16} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* PDF Viewer */}
        <section className="glass-crimson rounded-3xl p-3 sm:p-4 border border-rose-500/25 shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
          <div className="w-full h-[75vh] min-h-[540px] rounded-2xl overflow-hidden bg-[#0b0609]">
            <iframe
              src="/resume.pdf"
              title="Riya Singh Resume PDF"
              className="w-full h-full"
            />
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
