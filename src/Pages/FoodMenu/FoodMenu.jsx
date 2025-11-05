
// // import React from "react";

// // const menuItems = [
// //   {
// //     title: "Chinese Pasta",
// //     desc: "It's a testament to our.",
// //     price: "$15",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_1.png",
// //   },
// //   {
// //     title: "Egg and Cucumber",
// //     desc: "Fresh and crispy delight.",
// //     price: "$35.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_6.png",
// //   },
// //   {
// //     title: "Chicken Fried Rice",
// //     desc: "It's a testament to our.",
// //     price: "$25",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_2.png",
// //   },
// //   {
// //     title: "Chicken White Rice",
// //     desc: "It's a testament to our.",
// //     price: "$45.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_7.png",
// //   },
// //   {
// //     title: "Chicken Pizza",
// //     desc: "It's a testament to our.",
// //     price: "$115.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_3.png",
// //   },
// //   {
// //     title: "Spatial Barger",
// //     desc: "It's a testament to our.",
// //     price: "$65.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_8.png",
// //   },
// //   {
// //     title: "Chicken Noodles",
// //     desc: "It's a testament to our.",
// //     price: "$154.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_4.png",
// //   },
// //   {
// //     title: "Vegetables Burger",
// //     desc: "It's a testament to our.",
// //     price: "$75.50",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_9.png",
// //   },
// //   {
// //     title: "Grilled Chicken",
// //     desc: "It's a testament to our.",
// //     price: "$55.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_5.png",
// //   },
// //   {
// //     title: "Special Thali",
// //     desc: "It's a testament to our..",
// //     price: "$99.99",
// //     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_10.png",
// //   },
// // ];

// // const FoodMenu = () => {
// //   return (
// //     <div className="h- gull w-full bg-[#f4f1ea]">
// //     <div className="w-full mt-10 px-4 md:px-0 flex flex-col gap-6 p-10 bg-white ">
// //       {/* Title with icons */}
// //       <h1 className="flex items-center justify-center text-xl text-[#fc791a] gap-3">
// //         <img
// //           src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
// //           alt="icon"
// //           className="w-6 h-6"
// //         />
// //         FOOD MENU
// //         <img
// //           src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
// //           alt="icon"
// //           className="w-6 h-6"
// //         />
// //       </h1>

// //       <h3 className="text-center py-3 font-bold text-5xl">
// //         Fresheat Foods Menu
// //       </h3>

// //       {/* Category icons */}
// //       <div className="flex flex-wrap justify-center items-center gap-6 mb-10">
// //         <div className="flex items-center gap-2">
// //           <img
// //             src="https://gramentheme.com/html/fresheat/assets/img/menu/menuIcon1_1.png"
// //             alt="Fast Food"
// //           />
// //           <p className="font-bold text-xl">Fast Food</p>
// //         </div>
// //         <div className="flex items-center gap-2">
// //           <img
// //             src="https://gramentheme.com/html/fresheat/assets/img/menu/menuIcon1_2.png"
// //             alt="Drink & Juice"
// //           />
// //           <p className="font-bold text-xl">DRINK & JUICE</p>
// //         </div>
// //         <div className="flex items-center gap-2">
// //           <img
// //             src="https://gramentheme.com/html/fresheat/assets/img/menu/menuIcon1_3.png"
// //             alt="Chicken Pizza"
// //           />
// //           <p className="font-bold text-xl">CHICKEN PIZZA</p>
// //         </div>
// //         <div className="flex items-center gap-2 w-full justify-center mt-4">
// //           <img
// //             src="https://gramentheme.com/html/fresheat/assets/img/menu/menuIcon1_4.png"
// //             alt="Fresh Pasta"
// //           />
// //           <p className="font-bold text-xl">FRESH PASTA</p>
// //         </div>
// //       </div>

// //       {/* Menu items */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 px-6 md:px-24">
// //         {menuItems.map((item, i) => (
// //           <div key={i} className="flex items-start justify-between">
// //             <div className="flex items-start gap-4">
// //               <img src={item.img} alt={item.title} className="w-13 h-13" />
// //               <div className="flex flex-col">
// //                 <h3 className="font-bold text-xl">{item.title}</h3>
// //                 <p className="text-xs text-gray-500 leading-tight">
// //                   {item.desc}
// //                 </p>
// //               </div>
// //             </div>
// //             <p className="font-bold text-lg text-gray-700">{item.price}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //     </div>
// //   );
// // };

// // export default FoodMenu;
// import React from "react";

// const menuItems = [
//   {
//     title: "Chinese Pasta",
//     desc: "It's a testament to our.",
//     price: "$15",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_1.png",
//   },
//   {
//     title: "Egg and Cucumber",
//     desc: "Fresh and crispy delight.",
//     price: "$35.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_6.png",
//   },
//   {
//     title: "Chicken Fried Rice",
//     desc: "It's a testament to our.",
//     price: "$25",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_2.png",
//   },
//   {
//     title: "Chicken White Rice",
//     desc: "It's a testament to our.",
//     price: "$45.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_7.png",
//   },
//   {
//     title: "Chicken Pizza",
//     desc: "It's a testament to our.",
//     price: "$115.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_3.png",
//   },
//   {
//     title: "Spatial Barger",
//     desc: "It's a testament to our.",
//     price: "$65.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_8.png",
//   },
//   {
//     title: "Chicken Noodles",
//     desc: "It's a testament to our.",
//     price: "$154.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_4.png",
//   },
//   {
//     title: "Vegetables Burger",
//     desc: "It's a testament to our.",
//     price: "$75.50",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_9.png",
//   },
//   {
//     title: "Grilled Chicken",
//     desc: "It's a testament to our.",
//     price: "$55.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_5.png",
//   },
//   {
//     title: "Special Thali",
//     desc: "It's a testament to our..",
//     price: "$99.99",
//     img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_10.png",
//   },
// ];

// const FoodMenu = () => {
//   return (
//     <div className="w-full bg-[#f4f1ea] py-24 px-20">
//       <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 bg-white shadow-md rounded-2xl p-10">
        
//         {/* Title with icons */}
//         <h1 className="flex items-center justify-center text-2xl font-semibold text-[#fc791a] gap-3">
//           <img
//             src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//             alt="icon"
//             className="w-6 h-6"
//           />
//           FOOD MENU
//           <img
//             src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
//             alt="icon"
//             className="w-6 h-6"
//           />
//         </h1>

//         <h2 className="text-center py-4 font-extrabold text-4xl md:text-5xl text-gray-800">
//           Fresheat Foods Menu
//         </h2>

//         {/* Category icons */}
//         <div className="flex flex-wrap justify-center items-center gap-8 mt-6 mb-12">
//           {[
//             { src: "menuIcon1_1.png", label: "Fast Food" },
//             { src: "menuIcon1_2.png", label: "Drink & Juice" },
//             { src: "menuIcon1_3.png", label: "Chicken Pizza" },
//             { src: "menuIcon1_4.png", label: "Fresh Pasta" },
//           ].map((cat, i) => (
//             <div key={i} className="flex items-center gap-3">
//               <img
//                 src={`https://gramentheme.com/html/fresheat/assets/img/menu/${cat.src}`}
//                 alt={cat.label}
//                 className="w-10 h-10"
//               />
//               <p className="font-bold text-lg md:text-xl">{cat.label}</p>
//             </div>
//           ))}
//         </div>

//         {/* Menu items */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16 py-16">
//           {menuItems.map((item, i) => (
//             <div
//               key={i}
//               className="flex items-center justify-between border-b border-gray-200 pb-4"
//             >
//               {/* Left content */}
//               <div className="flex items-start gap-5">
//                 <img
//                   src={item.img}
//                   alt={item.title}
//                   className="w-14 h-14 object-cover rounded-full shadow-sm"
//                 />
//                 <div>
//                   <h3 className="font-bold text-lg text-gray-800">
//                     {item.title}
//                   </h3>
//                   <p className="text-sm text-gray-500">{item.desc}</p>
//                 </div>
//               </div>
//               {/* Price */}
//               <p className="font-bold text-lg text-[#fc791a]">{item.price}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FoodMenu;
import React from "react";

const menuItems = [
  {
    title: "Chinese Pasta",
    desc: "It's a testament to our.",
    price: "$15",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_1.png",
  },
  {
    title: "Egg and Cucumber",
    desc: "Fresh and crispy delight.",
    price: "$35.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_6.png",
  },
  {
    title: "Chicken Fried Rice",
    desc: "It's a testament to our.",
    price: "$25",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_2.png",
  },
  {
    title: "Chicken White Rice",
    desc: "It's a testament to our.",
    price: "$45.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_7.png",
  },
  {
    title: "Chicken Pizza",
    desc: "It's a testament to our.",
    price: "$115.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_3.png",
  },
  {
    title: "Spatial Barger",
    desc: "It's a testament to our.",
    price: "$65.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_8.png",
  },
  {
    title: "Chicken Noodles",
    desc: "It's a testament to our.",
    price: "$154.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_4.png",
  },
  {
    title: "Vegetables Burger",
    desc: "It's a testament to our.",
    price: "$75.50",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_9.png",
  },
  {
    title: "Grilled Chicken",
    desc: "It's a testament to our.",
    price: "$55.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_5.png",
  },
  {
    title: "Special Thali",
    desc: "It's a testament to our..",
    price: "$99.99",
    img: "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_10.png",
  },
];

const FoodMenu = () => {
  return (
    <div className="w-full bg-[#f4f1ea] py-16 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto bg-white shadow-md rounded-2xl p-6 sm:p-8 md:p-12 lg:p-16">
        
        {/* Title with icons */}
        <h1 className="flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-semibold text-[#fc791a] gap-3">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
            alt="icon"
            className="w-5 h-5 sm:w-6 sm:h-6"
          />
          FOOD MENU
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/icon/titleIcon.svg"
            alt="icon"
            className="w-5 h-5 sm:w-6 sm:h-6"
          />
        </h1>

        <h2 className="text-center py-4 font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800">
          Fresheat Foods Menu
        </h2>

        {/* Category icons */}
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 mt-6 mb-10">
          {[
            { src: "menuIcon1_1.png", label: "Fast Food" },
            { src: "menuIcon1_2.png", label: "Drink & Juice" },
            { src: "menuIcon1_3.png", label: "Chicken Pizza" },
            { src: "menuIcon1_4.png", label: "Fresh Pasta" },
          ].map((cat, i) => (
            <div
              key={i}
              className="flex items-center gap-2 sm:gap-3 w-[45%] sm:w-auto justify-center"
            >
              <img
                src={`https://gramentheme.com/html/fresheat/assets/img/menu/${cat.src}`}
                alt={cat.label}
                className="w-8 h-8 sm:w-10 sm:h-10"
              />
              <p className="font-bold text-base sm:text-lg md:text-xl">{cat.label}</p>
            </div>
          ))}
        </div>

        {/* Menu items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 sm:gap-y-8 py-5 gap-x-8 sm:gap-x-12 md:gap-x-16">
          {menuItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between border-b border-gray-200 pb-4 sm:pb-6"
            >
              {/* Left content */}
              <div className="flex items-start gap-4 sm:gap-5">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-full shadow-sm"
                />
                <div>
                  <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
              {/* Price */}
              <p className="font-bold text-sm sm:text-base md:text-lg text-[#fc791a]">
                {item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodMenu;