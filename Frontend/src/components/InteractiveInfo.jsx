import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, GraduationCap, Laptop, Trophy, Globe, User } from "lucide-react";
import MotionWrapper from "../MotionWrapper";

const infoData = [
  {
    id: "journey",
    title: "My Journey",
    icon: <GraduationCap />,
    description: "Started with a curiosity for how websites work, which led me to dive deep into the MERN stack. Over time, I've evolved from building simple static pages to complex, AI-integrated full-stack applications.",
    color: "bg-blue-500"
  },
  {
    id: "philosophy",
    title: "Code Philosophy",
    icon: <Laptop />,
    description: "I believe in writing clean, maintainable code that prioritizes user experience. For me, every project is an opportunity to learn something new and push technical boundaries.",
    color: "bg-teal-500"
  },
  {
    id: "hobbies",
    title: "Beyond the Screen",
    icon: <Coffee />,
    description: "When I'm not debugging or prompting LLMs, I enjoy exploring new tech tools, contributing to open-source, and staying updated with the latest AI research.",
    color: "bg-orange-500"
  },
  {
    id: "goals",
    title: "Future Aspirations",
    icon: <Trophy />,
    description: "I aim to specialize further in AI Agents and Autonomous Systems, creating tools that bridge the gap between human creativity and machine efficiency.",
    color: "bg-purple-500"
  }
];

export default function InteractiveInfo() {
  const [activeTab, setActiveTab] = useState(infoData[0].id);

  return (
    <section className="bg-[#1c2529] py-24 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <MotionWrapper delay={0}>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#a1d1b1] mb-16 text-center">
            TAP INTO <span className="text-white">MY WORLD</span>
          </h2>
        </MotionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {infoData.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-4 p-5 rounded-3xl transition-all text-left group ${
                  activeTab === item.id
                    ? "bg-teal-500 text-white shadow-xl shadow-teal-500/20 translate-x-4"
                    : "glass text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className={`p-3 rounded-2xl ${activeTab === item.id ? "bg-white/20" : "bg-white/5 group-hover:bg-white/10"}`}>
                  {React.cloneElement(item.icon, { size: 24 })}
                </div>
                <span className="font-bold text-lg">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Content Display */}
          <div className="lg:col-span-8 relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {infoData.map((item) => 
                activeTab === item.id && (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20, rotate: 1 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -20, rotate: -1 }}
                    transition={{ duration: 0.4 }}
                    className="glass w-full rounded-[40px] p-12 relative overflow-hidden group"
                  >
                    <div className={`absolute top-0 right-0 w-64 h-64 ${item.color} opacity-[0.03] blur-3xl -mr-20 -mt-20 group-hover:opacity-[0.08] transition-opacity duration-700`}></div>
                    
                    <div className="relative z-10">
                       <div className={`inline-block p-6 rounded-[28px] ${item.color} text-white mb-8 shadow-2xl`}>
                          {React.cloneElement(item.icon, { size: 48 })}
                       </div>
                       <h3 className="text-4xl font-bold text-white mb-6 italic">{item.title}</h3>
                       <p className="text-gray-300 text-xl leading-relaxed">
                         {item.description}
                       </p>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
