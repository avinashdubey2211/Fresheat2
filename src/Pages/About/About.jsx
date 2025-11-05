import React from 'react';
import { FaArrowRight } from "react-icons/fa";

const About = () => {
  return (
    <div className="w-full mt-10 px-4 md:px-0 flex flex-col items-center gap-6">
      
      {/* Title with icons */}
      <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
        About Us
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
      </h1>

      {/* Main Heading */}
      <h3 className="text-center text-4xl md:text-5xl font-extrabold text-black leading-snug">
        Variety of flavours from <br />
        American cuisine
      </h3>

      {/* Description */}
      <p className="text-center text-lg md:text-xl text-gray-600 max-w-3xl leading-relaxed">
        It is a long established fact that a reader will be distracted by the readable content 
        of a page when looking at its layout, the point being the established fact that it is readable.
      </p>

      {/* Button */}
      <button className="mt-4 flex items-center gap-3 justify-center bg-[#c80129] text-white font-semibold py-3 px-6  hover:bg-orange-700 transition text-lg">
        Order Now <FaArrowRight  className='bg-white text-red-600 py-1'/>
      </button>

    </div>
  );
};

export default About;