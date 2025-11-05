import React from "react";

const chefs = [
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/chefe/chefeThumb1_1.png",
    name: "Ralph Edwards",
    role: "Chef Lead",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/chefe/chefeThumb1_2.png",
    name: "Leslie Alexander",
    role: "Chef Assistant",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/chefe/chefeThumb1_3.png",
    name: "Ronald Richards",
    role: "Chef Assistant",
  },
];

const OurChef = () => {
  return (
    <div className="w-full bg-[#f4f1ea] py-12 sm:py-16 px-4 sm:px-8 lg:px-16">
      {/* Section Title */}
      <h1 className="flex items-center justify-center text-xl sm:text-2xl text-[#fc791a] font-semibold gap-3 mb-3">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6 sm:w-8 sm:h-8"
        />
        OUR CHEFE
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6 sm:w-8 sm:h-8"
        />
      </h1>

      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-10 text-[#1b1b1b]">
        Meet Our Expert Chefe
      </h2>

      {/* Chef Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
        {chefs.map((chef, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden text-center p-6"
          >
            <img
              src={chef.img}
              alt={chef.name}
              className="w-48 sm:w-56 md:w-64 mx-auto rounded-full bg-[#f4f1ea] object-contain"
            />
            <h3 className="mt-6 text-xl sm:text-2xl font-bold text-[#1b1b1b]">
              {chef.name}
            </h3>
            <p className="text-[#fc791a] font-medium text-sm sm:text-base">
              {chef.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurChef;