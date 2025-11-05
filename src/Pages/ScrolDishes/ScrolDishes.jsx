import React from "react";
import { motion } from "framer-motion";

const ScrolDishes = () => {
  const dishes = [
    "Chicken Pizza",
    "Grilled Chicken",
    "Chicken Fried Rice",
    "Chinese Pasta",
    "Veg Burger",
    "Spicy Wings",
    "Special Thali",
  ];

  return (
    <div className="w-full bg-black py-4 sm:py-6 overflow-hidden">
      <motion.div
        className="inline-block whitespace-nowrap font-extrabold text-white"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 10, // slower scroll speed
          ease: "linear",
        }}
      >
        {dishes.concat(dishes).map((dish, i) => (
          <span
            key={i}
            className="mx-6 sm:mx-12 inline-block text-xl sm:text-3xl md:text-4xl lg:text-7xl"
          >
            {dish} 
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrolDishes;