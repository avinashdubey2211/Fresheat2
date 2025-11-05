import React from "react";
import { motion } from "framer-motion";

const ScrollLogos = () => {
  const logos = [
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_1.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_5.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_6.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_3.png",
    "https://gramentheme.com/html/fresheat/assets/img/blog/burger-shape.png",
    "https://gramentheme.com/html/fresheat/assets/img/shape/bannerShape1_3.svg",
    "https://gramentheme.com/html/fresheat/assets/img/shape/burger-shape.png",
    "https://gramentheme.com/html/fresheat/assets/img/shape/bestFoodItemsShape1_1.png",
    "https://gramentheme.com/html/fresheat/assets/img/shape/player.svg",
    "https://gramentheme.com/html/fresheat/assets/img/shape/fry-shape.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_6.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_4.png",
    "https://gramentheme.com/html/fresheat/assets/img/logo/clientLogo1_5.png",
  ];

  return (
    <div className="w-full bg-[#fff7ef] py-6 overflow-hidden">
      <motion.div
        className="flex items-center whitespace-nowrap"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 30, // Adjust speed
          ease: "linear",
        }}
      >
        {[...logos, ...logos].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="logo"
            className="mx-8 inline-block h-16 sm:h-20 md:h-24 w-auto object-contain"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollLogos;