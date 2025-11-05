// import React from "react";
// import { FaUserAlt, FaTags } from "react-icons/fa";

// const FoodNews = () => {
//   const news = [
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_3.jpg",
//       date: "25",
//       month: "Dec",
//       author: "Admin",
//       category: "Noodles",
//       title: "Quick Cravings Unraveling Fast Food Delights",
//     },
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_1.jpg",
//       date: "15",
//       month: "Dec",
//       author: "Admin",
//       category: "Noodles",
//       title: "Fast Food Frenzy A Taste Of Convenience",
//     },
//     {
//       img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_2.jpg",
//       date: "17",
//       month: "Dec",
//       author: "Admin",
//       category: "Chicken",
//       title: "Benefits Of Health And Safety Measures",
//     },
//   ];

//   return (
//     <div className="bg-[#f4f1ea] py-10 px-5">
//       <div className="text-center mb-10">
//         <p className="text-orange-500 font-semibold flex justify-center items-center gap-2">
//           🍔 LATEST NEWS 🍔
//         </p>
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black">
//           Our Latest Foods News
//         </h2>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {news.map((item, index) => (
//           <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
//             <img
//               src={item.img}
//               alt={item.title}
//               className="w-full h-64 object-cover"
//             />
//             <div className="p-5">
//               <div className="flex items-center mb-4">
//                 <div className="bg-red-600 text-white text-center px-4 py-2 rounded-md font-bold mr-4">
//                   <p className="text-2xl">{item.date}</p>
//                   <p className="text-sm">{item.month}</p>
//                 </div>
//                 <div className="flex flex-col text-gray-600 text-sm">
//                   <div className="flex items-center gap-2">
//                     <FaUserAlt className="text-orange-500" />
//                     <span>By {item.author}</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <FaTags className="text-orange-500" />
//                     <span>{item.category}</span>
//                   </div>
//                 </div>
//               </div>
//               <h3 className="text-xl font-bold text-black mb-3">
//                 {item.title}
//               </h3>
//               <a
//                 href="#"
//                 className="text-orange-500 font-semibold hover:underline"
//               >
//                 Read More →
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FoodNews;


import React from "react";
import { FaUserAlt, FaTags } from "react-icons/fa";

const FoodNews = () => {
  const news = [
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_3.jpg",
      date: "25",
      month: "Dec",
      author: "Admin",
      category: "Noodles",
      title: "Quick Cravings Unraveling Fast Food Delights",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_1.jpg",
      date: "15",
      month: "Dec",
      author: "Admin",
      category: "Noodles",
      title: "Fast Food Frenzy A Taste Of Convenience",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_2.jpg",
      date: "17",
      month: "Dec",
      author: "Admin",
      category: "Chicken",
      title: "Benefits Of Health And Safety Measures",
    },
  ];

  return (
    <div className="bg-[#f4f1ea] py-10 px-4 sm:px-8 lg:px-16">
      {/* Section Header */}
      <div className="text-center mb-10">
        <p className="text-orange-500 font-semibold flex justify-center items-center gap-2 text-sm sm:text-base">
          🍔 LATEST NEWS 🍔
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-black mt-2">
          Our Latest Foods News
        </h2>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
        {news.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-52 sm:h-64 md:h-72 object-cover transition duration-300 hover:scale-105"
            />
            <div className="p-4 sm:p-5">
              <div className="flex items-center mb-4">
                <div className="bg-red-600 text-white text-center px-3 py-1 sm:px-4 sm:py-2 rounded-md font-bold mr-3 sm:mr-4">
                  <p className="text-xl sm:text-2xl leading-none">{item.date}</p>
                  <p className="text-xs sm:text-sm">{item.month}</p>
                </div>
                <div className="flex flex-col text-gray-600 text-xs sm:text-sm">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <FaUserAlt className="text-orange-500 text-xs sm:text-sm" />
                    <span>By {item.author}</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <FaTags className="text-orange-500 text-xs sm:text-sm" />
                    <span>{item.category}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-3 leading-snug">
                {item.title}
              </h3>
              <a
                href="#"
                className="text-orange-500 font-semibold text-sm sm:text-base hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodNews;