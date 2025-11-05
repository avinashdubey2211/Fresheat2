
import React from "react";

const  Pizza_page = () => {
  return (
    <div
      className="w-full h-screen bg-cover bg-center flex items-center justify-between px-8 md:px-20"
      style={{ backgroundImage: "url('https://gramentheme.com/html/fresheat/assets/img/bg/ctaBG1_1.jpg')" }}
    >
      {/* Left side: Text & Button */}
      <div className="text-white max-w-lg space-y-4">
        <h2 className="text-xl md:text-2xl font-semibold text-[#eb0029]">WELCOME FRESHEAT</h2>
        <h1 className="text-3xl md:text-5xl font-bold leading-snug">
          TODAY SPACIAL FOOD
        </h1>
            <p className="text-[#fc791a] font-bold py-2 text-xl ">Limit Time Offer</p>
        <button className="mt-4 bg-[#c80129] hover:bg-orange-600 transition-colors text-white font-semibold py-2 px-6 rounded flex items-center gap-2">
          ORDER NOW
        </button>
      </div>

      {/* Right side: Image */}
     <div className="hidden md:flex md:items-center md:justify-end w-[450px] lg:w-[500px]">
  <img
    src="https://gramentheme.com/html/fresheat/assets/img/cta/ctaThumb1_1.png"
    alt="Food"
    className="w-full object-contain"
  />
</div>

    </div>
  );
};

export default  Pizza_page;