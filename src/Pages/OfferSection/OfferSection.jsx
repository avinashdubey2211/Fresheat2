// import React, { useEffect, useState } from "react";

// const OfferSection = () => {
//   const [timeLeft, setTimeLeft] = useState({
//     days: 61,
//     hrs: 10,
//     mins: 46,
//     secs: 31,
//   });

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         let { days, hrs, mins, secs } = prev;
//         if (secs > 0) secs--;
//         else if (mins > 0) {
//           mins--;
//           secs = 59;
//         } else if (hrs > 0) {
//           hrs--;
//           mins = 59;
//           secs = 59;
//         } else if (days > 0) {
//           days--;
//           hrs = 23;
//           mins = 59;
//           secs = 59;
//         }
//         return { days, hrs, mins, secs };
//       });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div
//       className="relative w-full bg-cover bg-center py-12 px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-center"
//       style={{
//         backgroundImage:
//           "url('https://gramentheme.com/html/fresheat/assets/img/bg/offerBG1_1.jpg')",
//       }}
//     >
//       {/* LEFT BURGER IMAGE */}
//       <div className="flex justify-center md:justify-start w-full md:w-1/2 mb-8 md:mb-0">
//         <div className="bg-[#fc791a] rounded-t-full rounded-b-none p-6 sm:p-10 md:p-12 flex items-center justify-center">
//           <img
//             src="https://gramentheme.com/html/fresheat/assets/img/timer/timerThumb1_1.png"
//             alt="Burger"
//             className="w-56 sm:w-72 md:w-96 object-contain"
//           />
//         </div>
//       </div>

//       {/* RIGHT OFFER BOX */}
//       <div className="bg-[#1b1b1b]/90 text-white p-8 sm:p-10 rounded-lg shadow-xl max-w-lg w-full text-center md:text-left">
//         <div className="text-[#fc791a] font-semibold flex items-center justify-center md:justify-start gap-2 text-sm sm:text-base">
//           <span>🍔</span> SPECIAL OFFER <span>🍔</span>
//         </div>
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-6">
//           Get 30% Discount Every Item
//         </h2>

//         {/* TIMER */}
//         <div className="flex justify-center md:justify-start gap-4 mb-6">
//           {[
//             { label: "DAYS", value: timeLeft.days },
//             { label: "HRS", value: timeLeft.hrs },
//             { label: "MINS", value: timeLeft.mins },
//             { label: "SECS", value: timeLeft.secs },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="bg-[#fc791a] px-4 py-3 rounded-md w-20 sm:w-24"
//             >
//               <p className="text-2xl sm:text-3xl font-bold">{item.value}</p>
//               <p className="text-sm">{item.label}</p>
//             </div>
//           ))}
//         </div>

//         {/* BUTTON */}
//         <button className="bg-[#ff0033] hover:bg-[#d6002a] px-8 py-3 rounded-full text-white font-semibold flex items-center justify-center gap-2 mx-auto md:mx-0">
//           ORDER NOW <span className="text-lg">→</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OfferSection;


import React, { useEffect, useState } from "react";

const OfferSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 61,
    hrs: 10,
    mins: 46,
    secs: 31,
  });

  // simple countdown logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hrs, mins, secs } = prev;
        if (secs > 0) secs--;
        else if (mins > 0) {
          mins--;
          secs = 59;
        } else if (hrs > 0) {
          hrs--;
          mins = 59;
          secs = 59;
        } else if (days > 0) {
          days--;
          hrs = 23;
          mins = 59;
          secs = 59;
        }
        return { days, hrs, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative w-full bg-cover bg-center py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-center gap-10"
      style={{
        backgroundImage:
          "url('https://gramentheme.com/html/fresheat/assets/img/bg/offerBG1_1.jpg')",
      }}
    >
      {/* LEFT BURGER IMAGE */}
      <div className="flex justify-center w-full md:w-1/2">
        <div className="bg-[#fc791a] rounded-t-[150px] sm:rounded-t-[200px] rounded-b-none p-6 sm:p-10 md:p-12 flex items-center justify-center w-64 sm:w-80 md:w-96">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/timer/timerThumb1_1.png"
            alt="Burger"
            className="w-48 sm:w-64 md:w-80 object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* RIGHT OFFER BOX */}
      <div className="bg-[#1b1b1b]/90 text-white p-6 sm:p-8 md:p-10 rounded-lg shadow-xl w-full max-w-lg text-center md:text-left">
        <div className="text-[#fc791a] font-semibold flex items-center justify-center md:justify-start gap-2 text-sm sm:text-base">
          <span>🍔</span> SPECIAL OFFER <span>🍔</span>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mt-3 mb-6">
          Get 30% Discount Every Item
        </h2>

        {/* TIMER */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mb-6">
          {[
            { label: "DAYS", value: timeLeft.days },
            { label: "HRS", value: timeLeft.hrs },
            { label: "MINS", value: timeLeft.mins },
            { label: "SECS", value: timeLeft.secs },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#fc791a] px-4 py-3 sm:px-5 sm:py-4 rounded-md w-20 sm:w-24 md:w-28 flex flex-col items-center"
            >
              <p className="text-xl sm:text-2xl md:text-3xl font-bold leading-none">
                {item.value}
              </p>
              <p className="text-[11px] sm:text-xs mt-1 tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <button className="bg-[#ff0033] hover:bg-[#d6002a] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white font-semibold flex items-center justify-center gap-2 mx-auto md:mx-0 text-sm sm:text-base transition">
          ORDER NOW <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
};

export default OfferSection;