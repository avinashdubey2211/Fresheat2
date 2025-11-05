// import React from "react";
// import { FaInstagram } from "react-icons/fa";

// const InstaGallery = () => {
//   const images = [
//     "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_1.png",
//     "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=60",
//     "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=600&q=60",
//     "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60",
//   ];

//   return (
//     <section className="bg-[#f8f6f2] py-10">
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 md:px-8">
//         {images.map((img, i) => (
//           <div
//             key={i}
//             className="relative group overflow-hidden rounded-md cursor-pointer"
//           >
//             <img
//               src={img}
//               alt={`Gallery ${i + 1}`}
//               className="w-full h-52 md:h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
//             />
//             {/* Overlay */}
//             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
//               <FaInstagram className="text-white text-3xl md:text-4xl" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default InstaGallery;


import React from "react";
import { FaInstagram } from "react-icons/fa";

const InstaGallery = () => {
  const images = [
    "https://gramentheme.com/html/fresheat/assets/img/menu/menuThumb1_1.png",
    "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=600&q=60",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60",
  ];

  return (
    <section className="bg-[#f8f6f2] py-8 md:py-10">
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          gap-3 
          px-3 
          sm:px-6 
          md:px-10 
          lg:px-16
        "
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative group overflow-hidden rounded-md cursor-pointer"
          >
            <img
              src={img}
              alt={`Gallery ${i + 1}`}
              className="
                w-full 
                h-48 
                sm:h-56 
                md:h-64 
                lg:h-72 
                object-cover 
                transform 
                transition-transform 
                duration-500 
                group-hover:scale-110
              "
            />
            {/* Overlay + Icon */}
            <div
              className="
                absolute 
                inset-0 
                bg-black/40 
                opacity-0 
                group-hover:opacity-100 
                transition 
                duration-500 
                flex 
                items-center 
                justify-center
              "
            >
              <FaInstagram className="text-white text-3xl sm:text-4xl md:text-5xl" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InstaGallery;