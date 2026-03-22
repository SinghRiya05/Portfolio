import React from "react";
import { images } from "../../assets/image";
import { Github, Instagram, Linkedin, Twitter, Sparkles, Code2, BrainCircuit, Rocket } from "lucide-react";
import MotionWrapper from "../../MotionWrapper";

export default function About() {
  const bentoItems = [
    {
      title: "Who I Am",
      content: "I'm Riya Singh, a passionate Full-Stack Developer and AI Enthusiast. I bridge the gap between robust backend logic and stunning frontend experiences.",
      icon: <Code2 className="text-teal-400" size={24} />,
      className: "md:col-span-2 md:row-span-1",
      delay: 0.1
    },
    {
      title: "Tech Stack",
      content: "Expertise in MERN Stack, building scalable web architectures with a focus on performance and usability.",
      icon: <BrainCircuit className="text-emerald-400" size={24} />,
      className: "md:col-span-1 md:row-span-1",
      delay: 0.2
    },
    {
      title: "AI Integration",
      content: "Deeply interested in Generative AI, RAG systems, and AI Agents. I love making apps 'smarter'.",
      icon: <Sparkles className="text-blue-400" size={24} />,
      className: "md:col-span-1 md:row-span-2",
      delay: 0.3
    },
    {
      title: "My Mission",
      content: "To build software that doesn't just work, but delights users and solves real-world problems effectively.",
      icon: <Rocket className="text-orange-400" size={24} />,
      className: "md:col-span-1 md:row-span-1",
      delay: 0.4
    },
    {
      title: "Fun Fact",
      content: "I once built an AI persona that simulates a famous educator's teaching style!",
      className: "md:col-span-1 md:row-span-1",
      delay: 0.5
    }
  ];

  return (
    <section
      id="about"
      className="min-h-screen bg-[#1c2529] text-white flex flex-col items-center px-6 md:px-20 py-24"
    >
      <MotionWrapper delay={0}>
        <h2 className="text-4xl md:text-5xl font-extrabold text-teal-300 mb-16 text-center">
          ABOUT ME <span className="text-white">& MY JOURNEY</span>
        </h2>
      </MotionWrapper>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Large Intro Card */}
        <div className="md:col-span-2 md:row-span-2 glass rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Code2 size={120} />
          </div>
          <div className="relative z-10 space-y-6">
             <div className="inline-block p-3 rounded-2xl bg-teal-500/20 text-teal-300 mb-4">
               <Rocket size={32} />
             </div>
             <h3 className="text-3xl font-bold">A Bit More About Me</h3>
             <p className="text-gray-300 text-lg leading-relaxed">
               I’m a <span className="text-teal-400 font-bold">MERN stack developer</span> who thrives on solving complex challenges through clean code and innovative design. 
               My journey in tech is driven by an insatiable curiosity—from mastering the intricacies of React to exploring the cutting edge of <span className="text-emerald-400 font-bold">Generative AI</span>.
             </p>
             <p className="text-gray-400">
               When I'm not coding, you'll find me experimenting with new AI tools or contributing to the tech community.
             </p>
          </div>
          <div className="mt-8 flex gap-4">
             <a href="https://github.com/SinghRiya05" target="_blank" className="p-3 rounded-full bg-white/5 hover:bg-teal-500 transition-all"><Github size={20} /></a>
             <a href="https://www.linkedin.com/in/riya05singh/" target="_blank" className="p-3 rounded-full bg-white/5 hover:bg-teal-500 transition-all"><Linkedin size={20} /></a>
             <a href="https://x.com/RiyaRajput89506" target="_blank" className="p-3 rounded-full bg-white/5 hover:bg-teal-500 transition-all"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Bento Grid Items */}
        {bentoItems.map((item, idx) => (
          <MotionWrapper 
            key={idx} 
            delay={item.delay} 
            className={`${item.className} glass rounded-3xl p-6 hover:bg-white/10 transition-colors group cursor-default`}
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                {item.icon && <div className="mb-4">{item.icon}</div>}
                <h4 className="text-xl font-bold mb-2 group-hover:text-teal-300 transition-colors">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.content}</p>
              </div>
            </div>
          </MotionWrapper>
        ))}

        {/* Image Card */}
        <div className="md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden relative group">
           <img 
            src={images.about} 
            alt="Riya" 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
              <span className="font-bold text-teal-300">Digital Creator</span>
           </div>
        </div>
      </div>
    </section>
  );
}
