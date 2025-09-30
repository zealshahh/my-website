import Navbar from "../components/Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";
import Skills from "../components/Skills"

export default function About() {
  const [page, setPage] = useState("home");
  return (
    <div class="fixed top-0 left-0 w-screen h-screen bg-orange-50">
      {/* border */ }
      {/* border */ }
      <div className="fixed left-0 top-0 h-screen w-1/8 bg-orange-100"></div>
      <div className="fixed right-0 top-0 h-screen w-1/8 bg-orange-100"></div>
      
      <div className="flex ml-80 mr-70 mt-40">
        {/* Text */}
        <div className="md:w-5/8">
          <p className="flex text-pink-800 font-bold text-8xl">
            About Zeal
          </p>
          <p className = "mt-0.5 flex text-pink-700 text-xl ml-0.5">she/her</p>
          <p className = "text-gray-700 mt-8 text-2xl">I'm currently in my second-year at the Honors College of Rutgers University where I'm double majoring in Computer Science and Mathematics. I love to learn and explore new ideas, whether in tech, math, or beyond. </p>
          </div>
          <Skills />
          </div>
  
          <Navbar setPage={setPage} />

    </div>    
  );
}
