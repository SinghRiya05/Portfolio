import { useRef } from "react";
import { Route, Routes } from "react-router-dom";
import About from "./components/About/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./components/Home/Home";
import InteractiveInfo from "./components/InteractiveInfo";
import Navbar from "./components/Navbar";
import Project from "./components/Projects/Project";
import Resume from "./components/Resume/Resume";
import Skills from "./components/Skills/Skills";
import CustomCursor from "./components/ui/CustomCursor";
import Parallax3DField from "./components/ui/Parallax3DField";
import SmoothScrollProvider from "./components/ui/SmoothScrollProvider";

function App() {
  const innerSectionsRef = useRef(null);

  return (
    <SmoothScrollProvider>
      <div className="bg-[#080508] text-white min-h-screen selection:bg-rose-500/30 selection:text-rose-100">
        <div className="film-grain" aria-hidden="true" />
        <CustomCursor />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <main className="relative">
                  <Home />
                  <div ref={innerSectionsRef} className="relative">
                    <Parallax3DField containerRef={innerSectionsRef} />
                    <About />
                    <Skills />
                    <Project />
                    <InteractiveInfo />
                    <Contact />
                  </div>
                </main>
                <Footer />
              </>
            }
          />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
