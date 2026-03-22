import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Card({ title, description, demoLink, gitHub, image }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl overflow-hidden flex flex-col h-full group hover:border-teal-400/30 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c2529] via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Links */}
        <div className="flex items-center gap-4 mt-auto">
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-2.5 bg-teal-500 text-white font-bold rounded-xl hover:bg-teal-600 transition-all shadow-lg shadow-teal-500/20"
            >
              <ExternalLink size={18} /> Live
            </a>
          )}
          <a
            href={gitHub}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 border border-white/10 text-white font-bold rounded-xl hover:bg-white hover:text-[#1c2529] transition-all"
          >
            <Github size={18} /> Source
          </a>
        </div>
      </div>
    </motion.div>
  );
}
