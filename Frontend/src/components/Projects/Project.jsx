import React from "react";
import Card from "./Card";
import { images } from "../../assets/image";
import MotionWrapper from "../../MotionWrapper";

export default function Project() {
  return (
    <section
      id="projects"
      className="bg-[#1c2529] scroll-mt-16 min-h-screen text-white py-24 px-6 md:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <MotionWrapper delay={0}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-teal-300 mb-4">
              CRAFTED WITH <span className="text-white">PASSION</span>
            </h2>
            <div className="w-20 h-1.5 bg-teal-500 mx-auto rounded-full"></div>
          </MotionWrapper>
          <MotionWrapper delay={0.2}>
            <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
              A collection of projects where I've combined technical expertise with creative problem solving.
            </p>
          </MotionWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <Card 
            title={"Knowtify AI Assistant"}
            description={"An AI-powered RAG system delivering context-aware chat. Retrieves knowledge from PDFs, YouTube, and websites using semantic search."}
            image={images.knowtify}
            gitHub={"https://github.com/SinghRiya05/NoteAI"}
            demoLink={"https://knowtify-plum.vercel.app/"}
          />
          
          <Card
            title={"MERN Blog-Space"}
            description={"Modern full-stack blogging platform with secure authentication, engaging interfaces, and seamless community content exploration."}
            image={images.blog}
            demoLink={"https://blog-application-tau-steel.vercel.app/"}
            gitHub={"https://github.com/SinghRiya05/Blog_Application.git"}
          />
          
          <Card
            title={"AI Persona Project"}
            description={"Simulates educational teaching styles using advanced AI modeling to provide mentorship-like coding guidance and tech insights."}
            image={images.persona} 
            gitHub={"https://github.com/SinghRiya05/Persona_project.git"} 
            demoLink={"https://persona-project-neon.vercel.app/"}
          />
        </div>
      </div>
    </section>
  );
}
