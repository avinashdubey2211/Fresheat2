
// import React, { useEffect, useRef } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const Food_item = () => {
//   const scrollRef = useRef(null);

//   // AOS initialize
//   useEffect(() => {
//     AOS.init({ duration: 1500, once: false });
//   }, []);

//   // har 4 sec me AOS refresh
//   useEffect(() => {
//     const interval = setInterval(() => {
//       AOS.refreshHard();
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   // auto scroll horizontally
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (scrollRef.current) {
//         scrollRef.current.scrollBy({
//           left: 280, // ek card ki width ke barabar
//           behavior: "smooth",
//         });

//         // agar end tak pahunch gaya to wapas start par le jao
//         if (
//           scrollRef.current.scrollLeft + scrollRef.current.clientWidth >=
//           scrollRef.current.scrollWidth
//         ) {
//           scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
//         }
//       }
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   const foods = [
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_1.png",
//       title: "Chicken Pizza",
//       desc: "The Registration free",
//       price: "$26.99",
//     },
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_2.png",
//       title: "Egg And Cucumber",
//       desc: "The Registration free",
//       price: "$28.99",
//     },
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png",
//       title: "Chicken Fried Rice",
//       desc: "The Registration free",
//       price: "$100.99",
//     },
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_4.png",
//       title: "Chicken Leg Piece",
//       desc: "The Registration free",
//       price: "$20.99",
//     },
//   ];

//   return (
//     <div className="w-full h-full mt-10">
// <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
//   <img
//     src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//     alt="icon"
//     className="w-6 h-6"
//   />
//   Best Food
//   <img
//     src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//     alt="icon"
//     className="w-6 h-6"
//   />
// </h1>
//       <p className="text-center text-6xl font-bold py-4 text-[#010f1c]">
//         Popular food item
//       </p>

//       {/* scrollable container */}
//       <div
//         ref={scrollRef}
//         className="flex gap-6 overflow-x-auto scroll-smooth p-10 no-scrollbar"
//       >
//         {foods.map((food, index) => (
//           <div
//             key={index}
//             data-aos="fade-left"
//             data-aos-delay={index * 500}
//             className="p-4 shadow-lg hover:shadow-2xl transition duration-500 rounded-xl text-center min-w-[250px] bg-white"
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

// export default Food_item;


import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const Food_item = () => {
  const scrollRef = useRef(null);

  // Auto scroll horizontally every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollBy({
          left: 280,
          behavior: "smooth",
        });
        if (
          scrollRef.current.scrollLeft + scrollRef.current.clientWidth >=
          scrollRef.current.scrollWidth
        ) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const foods = [
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_1.png",
      title: "Chicken Pizza",
      desc: "The Registration free",
      price: "$26.99",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_2.png",
      title: "Egg And Cucumber",
      desc: "The Registration free",
      price: "$28.99",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png",
      title: "Chicken Fried Rice",
      desc: "The Registration free",
      price: "$100.99",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/food-items/item1_4.png",
      title: "Chicken Leg Piece",
      desc: "The Registration free",
      price: "$20.99",
    },
  ];

  // Motion animation variants (like AOS fade-left)
  const fadeLeft = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="w-full h-full mt-10">
      {/* Title */}
      <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
        Best Food
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
          alt="icon"
          className="w-6 h-6"
        />
      </h1>

      <p className="text-center text-6xl font-bold py-4 text-[#010f1c]">
        Popular food item
      </p>

      {/* Scrollable Cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth p-10 no-scrollbar"
      >
        {foods.map((food, index) => (
          <motion.div
            key={index}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: index * 0.2 }}
            className="p-4 shadow-lg hover:shadow-2xl transition duration-500 rounded-xl text-center min-w-[250px] bg-white"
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

export default Food_item;