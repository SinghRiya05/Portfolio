import React from "react";
import { motion } from "framer-motion";

function Card({ name, category }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-default group hover:border-teal-400/50 transition-colors"
    >
      <div className="text-xs font-bold uppercase tracking-widest text-teal-500 mb-2 opacity-50 group-hover:opacity-100 transition-opacity">
        {category}
      </div>
      <span className="font-bold text-lg text-white group-hover:text-teal-300 transition-colors">
        {name}
      </span>
    </motion.div>
  );
}

export default Card;
