import React from "react";
import { images } from "../../assets/image";
import MotionWrapper from "../../MotionWrapper";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";

function Home() {
  const navigate = useNavigate();
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-16 overflow-hidden bg-[#1c2529] flex flex-col md:flex-row items-center px-8 md:px-20"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse-slow"></div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 text-center md:text-left space-y-8">
        <MotionWrapper delay={0}>
          <h1 className="text-4xl lg:text-7xl md:text-5xl font-extrabold text-white">
            Hi There! <span className="inline-block animate-bounce">👋</span>
          </h1>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <h2 className="text-5xl md:text-6xl font-bold lg:text-8xl">
            I’m{" "}
            <span className="text-gradient">
              Riya Singh
            </span>
          </h2>
        </MotionWrapper>

        <MotionWrapper delay={0.4}>
          <div className="h-12 md:h-16 text-2xl md:text-4xl text-gray-300 font-medium">
            <span className="text-teal-400">
              <Typewriter
                words={[
                  "MERN Stack Developer",
                  "Generative AI Enthusiast",
                  "AI Agent Builder",
                  "Creative Problem Solver",
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.6}>
          <div className="flex flex-wrap justify-center md:justify-start gap-5 pt-4">
            <Link
              to="projects"
              smooth={true}
              className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl shadow-xl shadow-teal-500/20 transition-all transform hover:-translate-y-1 font-bold cursor-pointer"
            >
              Explore My Work
            </Link>
            <button
              onClick={() => navigate("/resume")}
              className="px-8 py-4 border-2 border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 font-bold"
            >
              View Resume
            </button>
          </div>
        </MotionWrapper>
      </div>

      {/* Right Image with Floating Effect */}
      <MotionWrapper delay={0.8} direction="right" className="flex-1">
        <div className="relative flex justify-center mt-12 md:mt-0 animate-float">
          <div className="absolute inset-0 bg-teal-400/20 rounded-full blur-2xl scale-75"></div>
          <img
            src={images.Home1}
            alt="profile"
            className="relative w-80 md:w-[450px] lg:w-[550px] object-contain drop-shadow-2xl filter brightness-110"
          />
        </div>
      </MotionWrapper>
    </section>
  );
}

export default Home;
