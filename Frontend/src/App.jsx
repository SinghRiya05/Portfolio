import About from "./components/About/About";
import Footer from "./components/Footer";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar";
import Project from "./components/Projects/Project";
import Resume from "./components/Resume/Resume";
import Skills from "./components/Skills/Skills";
import InteractiveInfo from "./components/InteractiveInfo";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
     
      <Routes>
        <Route
          path="/"
          element={
            <>
             <Navbar />
              <Home />
              <About />
              <InteractiveInfo />
              <Skills />
              <Project />
              <Footer />
            </>
          }
        />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </>
  );
}

export default App;
