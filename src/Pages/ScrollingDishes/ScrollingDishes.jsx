// import React from "react";
// import { motion } from "framer-motion";

// const ScrollingDishes = () => {
//   const dishes = [
//     "Chicken Pizza",
//     "Grilled Chicken",
//     "Chicken Fried Rice",
//     "Chinese Pasta",
//     "Veg Burger",
//     "Spicy Wings",
//     "Special Thali",
//   ];

//   return (
//     <div className="w-full bg-[#f4f1ea] py-6 overflow-hidden">
//       <motion.div
//         className="inline-block whitespace-nowrap text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#fc791a]"
//         animate={{ x: ["0%", "-100%"] }}
//         transition={{
//           repeat: Infinity,
//           duration: 25, // slow smooth motion
//           ease: "linear",
//         }}
//       >
//         {dishes.concat(dishes).map((dish, i) => (
//           <span key={i} className="mx-12 inline-block">
//             {dish} 🍗
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// };

// export default ScrollingDishes;


import React from "react";
import { motion } from "framer-motion";

const ScrollingDishes = () => {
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
    <div className="w-full bg-[#f4f1ea] py-4 sm:py-6 overflow-hidden">
      <motion.div
        className="inline-block whitespace-nowrap font-extrabold text-[#fc791a]"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 25, // smooth slow scroll
          ease: "linear",
        }}
      >
        {dishes.concat(dishes).map((dish, i) => (
          <span
            key={i}
            className="mx-6 sm:mx-12 inline-block text-xl sm:text-3xl md:text-4xl lg:text-7xl"
          >
            {dish} 🍗
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollingDishes;