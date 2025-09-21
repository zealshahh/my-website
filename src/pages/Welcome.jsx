import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import friends from  "../assets/friends.png";
import family from "../assets/family.JPG"
import guitar from "../assets/guitar.png"
import utah from "../assets/utah.png"
import aquarium from "../assets/aquarium.jpg"
import nice from "../assets/nice.jpg"
import cinnamon from "../assets/cinnamon.jpeg"
import verizon from "../assets/verizon.png"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import ImageSliderBottom from "../components/ImageSliderBottom"

export default function Welcome() {
  const [page, setPage] = useState("home");
  const images = [friends, family, guitar, cinnamon, aquarium, utah, nice, verizon]
    return (
      
<div class="fixed top-0 left-0 w-screen h-screen bg-orange-50">
{/* border */ }
       <div className="fixed left-0 top-0 h-screen w-1/8 bg-orange-100"></div>
        <div className="fixed right-0 top-0 h-screen w-1/8 bg-orange-100"></div>
       


    
      {/* Zeal Section */}
      <div className="flex ml-80 mr-90 mt-40">
        {/* Text */}
        <div className="md:w-5/8">
          <h1 className="flex font-bold mb-5 text-pink-700 -mt-50 justify-between md:px-0 mt-10">
            Hi! I'm Zeal.
          </h1>
          <p className="text-gray-700 text-lg">
            I'm a student and aspiring software engineer passionate about building impactful and user-friendly applications.
          </p>
        </div>
        <Navbar setPage={setPage} />
      {/* Button */}
      <button className="flex mt-20 ml-10 items-center justify-center md:px-12 -mt-12 bg-pink-800 h-15 w-50 rounded-lg text-white">
      Send me a message!
      </button>
      {/* image slide */ }
   
      <ImageSliderBottom images={images} />      

  
          
    
      </div>
    </div>
    )};    