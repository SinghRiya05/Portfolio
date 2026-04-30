import React from "react";
import Card from "./Card";
import MotionWrapper from "../../MotionWrapper";

function Skills() {
  const skills = [
    { category: "Frontend", name: "HTML" },
    { category: "Frontend", name: "CSS" },
    { category: "Frontend", name: "JavaScript (ES6+)" },
    { category: "Frontend", name: "React.js" },
    { category: "Frontend", name: "Next.js" },
    { category: "Frontend", name: "Tailwind CSS" },
    { category: "Frontend", name: "Redux toolkit" },

    { category: "Backend / DB", name: "Node.js" },
    { category: "Backend / DB", name: "Express.js" },
    { category: "Backend / DB", name: "MongoDB" },
    { category: "Backend / DB", name: "MySQL" },

    { category: "Generative AI", name: "LLMs" },
    { category: "Generative AI", name: "RAG" },
    { category: "Generative AI", name: "AI Agents" },
    { category: "Generative AI", name: "Prompt Engineering" },
    { category: "Generative AI", name: "Vector Databases" },

    { category: "Tools & Others", name: "Git & GitHub" },
    { category: "Tools & Others", name: "Postman" },
    { category: "Tools & Others", name: "VS Code" },
    { category: "Tools & Others", name: "Socket.io" },
  ];

  return (
    <section
      id="skills"
      className="bg-[#1c2529] scroll-mt-16 min-h-screen text-white py-24 px-6 md:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <MotionWrapper delay={0}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-teal-300 mb-4">
              TECHNICAL <span className="text-white">ARSENAL</span>
            </h2>
            <div className="w-20 h-1.5 bg-teal-500 mx-auto rounded-full"></div>
          </MotionWrapper>
          <MotionWrapper delay={0.2}>
            <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
              A comprehensive stack of technologies I leverage to build modern, AI-integrated applications.
            </p>
          </MotionWrapper>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} name={skill.name} category={skill.category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
