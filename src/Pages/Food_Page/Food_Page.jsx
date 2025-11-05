

import React from "react";
import { FaArrowRight } from "react-icons/fa";

const Food_Page = () => {
  return (
    <div className="w-full py-12 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid gap-6 sm:gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 1 */}
        <div
          className="shadow-lg flex flex-col md:flex-row items-center md:items-start p-6 sm:p-8 gap-6 bg-cover bg-center rounded-xl"
          style={{
            backgroundImage:
              "url('https://gramentheme.com/html/fresheat/assets/img/bg/offerBG1_1.jpg')",
          }}
        >
          {/* Text */}
          <div className="flex-1 text-center md:text-left text-white">
            <h3 className="text-xs sm:text-sm font-bold text-[#c80129]">
              ON THIS WEEK
            </h3>
            <p className="mt-3 text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              SPICY FRIED <br /> CHICKEN
            </p>
            <p className="text-[#fc791a] font-bold py-2 text-xs sm:text-sm">
              Limit Time Offer
            </p>
            <button className="mt-2 flex items-center justify-center md:justify-start gap-2 text-white bg-[#c80129] py-2 px-4 text-sm sm:text-base rounded-md hover:bg-orange-700 transition">
              Order Now <FaArrowRight />
            </button>
          </div>
          {/* Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/offer/offerThumb1_1.png"
              alt="Special Offer 1"
              className="w-32 sm:w-40 md:w-48 h-auto object-contain"
            />
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="shadow-lg flex flex-col md:flex-row items-center md:items-start p-6 sm:p-8 gap-6 bg-cover bg-center rounded-xl"
          style={{
            backgroundImage:
              "url('https://gramentheme.com/html/fresheat/assets/img/bg/offerBG1_1.jpg')",
          }}
        >
          {/* Text */}
          <div className="flex-1 text-center md:text-left text-white">
            <h3 className="text-xs sm:text-sm font-bold text-[#c80129]">
              ON THIS WEEK
            </h3>
            <p className="mt-3 text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              TODAY SPECIAL FOOD
            </p>
            <p className="text-[#fc791a] font-bold py-2 text-xs sm:text-sm">
              Limit Time Offer
            </p>
            <button className="mt-2 flex items-center justify-center md:justify-start gap-2 text-white bg-[#fc791a] py-2 px-4 text-sm sm:text-base rounded-md hover:bg-red-700 transition">
              Order Now <FaArrowRight />
            </button>
          </div>
          {/* Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/offer/offerThumb1_2.png"
              alt="Special Offer 2"
              className="w-32 sm:w-40 md:w-48 h-auto object-contain"
            />
          </div>
        </div>

        {/* Card 3 */}
        <div
          className="shadow-lg flex flex-col md:flex-row items-center md:items-start p-6 sm:p-8 gap-6 bg-cover bg-center rounded-xl"
          style={{
            backgroundImage:
              "url('https://gramentheme.com/html/fresheat/assets/img/bg/offerBG1_1.jpg')",
          }}
        >
          {/* Text */}
          <div className="flex-1 text-center md:text-left text-white">
            <h3 className="text-xs sm:text-sm font-bold text-[#c80129]">
              ON THIS WEEK
            </h3>
            <p className="mt-3 text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              SPECIAL CHICKEN ROLL
            </p>
            <p className="text-[#fc791a] font-bold py-2 text-xs sm:text-sm">
              Limit Time Offer
            </p>
            <button className="mt-2 flex items-center justify-center md:justify-start gap-2 text-white bg-[#c80129] py-2 px-4 text-sm sm:text-base rounded-md hover:bg-red-700 transition">
              Order Now <FaArrowRight />
            </button>
          </div>
          {/* Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/offer/offerThumb1_3.png"
              alt="Special Offer 3"
              className="w-32 sm:w-40 md:w-48 h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Food_Page;