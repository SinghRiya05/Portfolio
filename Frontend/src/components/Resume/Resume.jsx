import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { useNavigate } from "react-router-dom";

export default function Resume() {
    const navigate=useNavigate();
  return (
    <>
      
      <div className="min-h-screen bg-[#1c2529] text-white px-6 md:px-20 ">
        <button className="text-lg underline py-5 text-teal-300 cursor-pointer " onClick={()=>navigate("/")}> Go Back</button>
       

        {/* PDF Viewer Section */}
        <section className="mb-12">
          
          <div className="w-full h-[600px] border rounded overflow-hidden mb-4">
            <iframe
              src="/resume.pdf"
              title="Resume PDF"
              className="w-full h-full"
            ></iframe>
          </div>
          <a
            href="/resume.pdf"
            download
            className="inline-block px-6 py-2 bg-[#a1d1b1] text-[#1c2529] rounded font-semibold"
          >
            Download Resume
          </a>
        </section>
     
      </div>
      <Footer />
    </>
  );
}
