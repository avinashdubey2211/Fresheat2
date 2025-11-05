// import React from 'react';

// const foods = [
//     {
//     img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png",
//     title: "Chicken Fried Rice",
//     desc: "The Registration free",
//     price: "$100.99",
//   },
  
//    {
//     img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_2.png",
//     title: "Chinese Pasta",
//     desc: "The Registration free",
//     price: "$15.99",
//   },
//     {
//     img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_1.png",
//     title: "Chicken Pizza",
//     desc: "The Registration free",
//     price: "$26.99",
//   },
 
//   {
//     img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_4.png",
//     title: "Chicken Noodles",
//     desc: "The Registration free",
//     price: "$39.99",
//   },
//   {
//     img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_5.png",
//     title: "Grilled Chicken",
//     desc: "The Registration free",
//     price: "$20.99",
//   },
// ];

// const Popular_dish = () => {
//   return (
//     <div className="h-full w-full mt-16 py-5 bg-[#f4f1ea]">
//       <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
//         <img
//           src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//           alt="icon"
//           className="w-6 h-6"
//         />
//         POPULAR DISHES
//         <img
//           src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//           alt="icon"
//           className="w-6 h-6"
//         />
//       </h1>
//       <h3 className="text-center py-3 font-bold text-5xl">Best selling Dishes</h3>

//       {/* Grid with 3 cards in a row */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 mt-8">
//         {foods.map((food, index) => (
//           <div
//             key={index}
//             data-aos="fade-left"
//             data-aos-delay={index * 500}
//             className="p-4 shadow-lg hover:shadow-2xl transition duration-500 rounded-xl text-center bg-white"
//           >
//             <img src={food.img} alt={food.title} className="mx-auto" />
//             <h3 className="text-center p-5 font-bold text-2xl">{food.title}</h3>
//             <p className="font-roboto text-base font-normal leading-4 text-[rgb(92,101,116)]">
//               {food.desc}
//             </p>
//             <p className="text-lg font-semibold text-[#eb0029]">{food.price}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Popular_dish;


import React from "react";
import { motion } from "framer-motion";

const foods = [
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png",
    title: "Chicken Fried Rice",
    desc: "The Registration free",
    price: "$100.99",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_2.png",
    title: "Chinese Pasta",
    desc: "The Registration free",
    price: "$15.99",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_1.png",
    title: "Chicken Pizza",
    desc: "The Registration free",
    price: "$26.99",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_4.png",
    title: "Chicken Noodles",
    desc: "The Registration free",
    price: "$39.99",
  },
  {
    img: "https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_5.png",
    title: "Grilled Chicken",
    desc: "The Registration free",
    price: "$20.99",
  },
];

const Popular_dish = () => {
  // Framer Motion fade-left effect (like AOS)
  const fadeLeft = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="h-full w-full mt-16 py-5 bg-[#f4f1ea]">
      {/* Title Section */}
      <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
        POPULAR DISHES
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
      </h1>
      <h3 className="text-center py-3 font-bold text-5xl">Best Selling Dishes</h3>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 mt-8">
        {foods.map((food, index) => (
          <motion.div
            key={index}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: index * 0.2 }}
            className="p-4 shadow-lg hover:shadow-2xl transition duration-500 rounded-xl text-center bg-white"
          >
            <img src={food.img} alt={food.title} className="mx-auto" />
            <h3 className="text-center p-5 font-bold text-2xl">{food.title}</h3>
            <p className="font-roboto text-base font-normal leading-4 text-[rgb(92,101,116)]">
              {food.desc}
            </p>
            <p className="text-lg font-semibold text-[#eb0029]">{food.price}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Popular_dish;