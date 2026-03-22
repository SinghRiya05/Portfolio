import React, { useState, useEffect } from "react";
import { GitBranch, Heart, Menu, X, Terminal } from "lucide-react";
import { Link } from "react-scroll";
import { Navigate, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#1c2529]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-2xl font-black tracking-tighter cursor-pointer flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
             <Terminal className="text-white" size={24} />
          </div>
          <span className="text-white">RIYA<span className="text-teal-400">.CODE</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-gray-400">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                spy={true}
                duration={500}
                activeClass="text-teal-400"
                className="cursor-pointer hover:text-white transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
          
          <a 
            href="https://github.com/SinghRiya05/Portfolio.git" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
          >
            <GitBranch size={24} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-[#1c2529] z-[-1] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            smooth={true}
            duration={500}
            onClick={() => setOpen(false)}
            className="text-3xl font-bold text-white hover:text-teal-400 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
