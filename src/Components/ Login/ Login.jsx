
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaMapMarkerAlt,
//   FaEnvelope,
//   FaPhoneAlt,
//   FaFacebookF,
//   FaTwitter,
//   FaLinkedinIn,
//   FaYoutube,
//   FaAngleRight,
// } from "react-icons/fa";

// const Login = () => {
//   const navigate = useNavigate();

//   return (
//     <>
//     <div className="min-h-[80vh] flex items-center justify-center bg-linear-to-r from-purple-500 via-pink-500 to-orange-400 p-4">
//       <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 sm:p-8 md:p-10 w-full max-w-[90%] sm:max-w-sm md:max-w-md lg:max-w-lg text-center">
        
      //   {/* Logo */}
      //   <div className="flex justify-center mb-4">
      //     <img
      //       src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
      //       alt="Logo"
      //       className="h-12 sm:h-14 cursor-pointer"
      //       onClick={() => navigate("/")}
      //     />
      //   </div>

      // <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-6 
      //   bg-linear-to-r from-purple-500 via-red-500 to-orange-600 
      //   bg-clip-text text-transparent">
      //        Login
      //      </h2>
//         <form className="space-y-5">
//           {/* First Name */}
//           <div>
//             <input
//               type="text"
//               placeholder="First Name"
//               className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             />
//           </div>

//           {/* Last Name */}
//           <div>
//             <input
//               type="text"
//               placeholder="Last Name"
//               className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             />
//           </div>

//           {/* OTP */}
//           <div>
//             <input
//               type="text"
//               placeholder="Enter OTP"
//               className="w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm sm:text-base"
//             />
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 md:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-xs sm:text-sm text-gray-600 mt-6">
//           Don’t have an account?{" "}
//           <a href="#" className="text-orange-500 hover:underline">
//             Sign up
//           </a>
//         </p>
//       </div>
//     </div>

//     {/* fooder */}

//           <footer className="bg-[#0a1425] py-4  text-white w-full overflow-hidden">
//                 {/* Top Contact Info */}
//                 <div className="bg-orange-500 py-6 px-4 md:py-8 md:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-b-2xl">
//                   {/* Address */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaMapMarkerAlt className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">Address</p>
//                       <p className="text-white/90 text-xs md:text-sm">
//                         4648 Rocky Road Philadelphia
//                       </p>
//                     </div>
//                   </div>
          
//                   {/* Email */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaEnvelope className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">Send Email</p>
//                       <p className="text-white/90 text-xs md:text-sm">info@example.com</p>
//                     </div>
//                   </div>
          
//                   {/* Phone */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaPhoneAlt className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">
//                         Call Emergency
//                       </p>
//                       <p className="text-white/90 text-xs md:text-sm">+88 0123 654 99</p>
//                     </div>
//                   </div>
//                 </div>
          
//                 {/* Main Footer Section */}
//                 <div className="py-10 px-4 md:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
//                   {/* Logo & About */}
//                   <div>
//                     <div className="flex items-center gap-2 mb-4">
//                       <img
//                         src="https://gramentheme.com/html/fresheat/assets/img/logo/logoWhite.svg"
//                         alt="Fresheat Logo"
//                         onClick={() => navigate("/")}
//                          className="w-32 md:w-36"
//                       />
//                     </div>
//                     <p className="text-gray-400 text-sm leading-relaxed mb-4">
//                       Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
//                       lacinia curabitur lacinia mollis.
//                     </p>
//                     <div className="flex gap-3 mt-4">
//                       {[
//                         <FaFacebookF />,
//                         <FaTwitter />,
//                         <FaLinkedinIn />,
//                         <FaYoutube />,
//                       ].map((icon, i) => (
//                         <a
//                           key={i}
//                           href="#"
//                           className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition rounded-md"
//                         >
//                           {icon}
//                         </a>
//                       ))}
//                     </div>
//                   </div>
          
//                   {/* Quick Links */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Quick Links
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <ul className="space-y-2 text-gray-400 text-sm">
//                       {[
//                         "About Us",
//                         "Our Gallery",
//                         "Our Blogs",
//                         "FAQ’s",
//                         "Contact Us",
//                       ].map((item, i) => (
//                         <li
//                           key={i}
//                           className="flex items-center gap-2 hover:text-orange-500 transition"
//                         >
//                           <FaAngleRight /> {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
          
//                   {/* Our Menu */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Our Menu
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <ul className="space-y-2 text-gray-400 text-sm">
//                       {[
//                         "Burger King",
//                         "Pizza King",
//                         "Fresh Food",
//                         "Vegetable",
//                         "Desserts",
//                       ].map((item, i) => (
//                         <li
//                           key={i}
//                           className="flex items-center gap-2 hover:text-orange-500 transition"
//                         >
//                           <FaAngleRight /> {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
          
//                   {/* Contact Us */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Contact Us
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <p className="text-gray-400 text-sm">
//                       Monday – Friday:{" "}
//                       <span className="text-white font-semibold">8am – 4pm</span>
//                     </p>
//                     <p className="text-gray-400 text-sm mb-4">
//                       Saturday:{" "}
//                       <span className="text-white font-semibold">8am – 12am</span>
//                     </p>
          
//                     <div className="flex mb-3">
//                       <input
//                         type="email"
//                         placeholder="Your email address"
//                         className="p-3 w-full rounded-l-md text-black bg-white text-sm outline-none"
//                       />
//                       <button className="bg-orange-500 px-4 rounded-r-md text-white font-bold hover:bg-orange-600 transition">
//                         →
//                       </button>
//                     </div>
          
//                     <label className="text-gray-400 text-xs flex items-start gap-2 leading-snug">
//                       <input type="checkbox" className="mt-0.5" />
//                       <span>
//                         I agree to the{" "}
//                         <a href="#" className="text-orange-500 underline">
//                           Privacy Policy
//                         </a>
//                       </span>
//                     </label>
//                   </div>
//                 </div>
          
//                 {/* Bottom Section */}
//                 <div className="bg-[#eb0029] text-white py-8 px-3 text-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
//                   <p>© All Copyright 2024 by FreshEat</p>
//                   <button className="hover:underline">Terms & Condition</button>
//                   <button className="hover:underline">Privacy Policy</button>
//                 </div>
//               </footer>
//     </>
//   );
// };
// export default Login;


// import React, { useState } from "react";
// import {
//   FaMapMarkerAlt,
//   FaEnvelope,
//   FaPhoneAlt,
//   FaFacebookF,
//   FaTwitter,
//   FaLinkedinIn,
//   FaYoutube,
//   FaAngleRight,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// import { loginUser } from "../../api";

// const Login = () => {
//     const navigate = useNavigate();

//   const [email, setEmail] = useState("eve.holt@reqres.in");
//   const [password, setPassword] = useState("cityslicka");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await loginUser({ email, password });
//       console.log("✅ Login Success:", res);
//       alert("Login successful! Token: " + res.token);
//     } catch (err) {
//       alert("❌ Invalid credentials");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//  <div className="flex items-center justify-center min-h-[80vh] bg-linear-to-r from-orange-400 via-pink-500 to-red-500">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-96 border border-white/50"
//       >
//          {/* Logo */}
//         <div className="flex justify-center mb-4">
//           <img
//             src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
//             alt="Logo"
//             className="h-12 sm:h-14 cursor-pointer"
//             onClick={() => navigate("/")}
//           />
//         </div>

//       <h2 className="text-2xl sm:text-3xl md:text-3xl  text-center font-bold mb-6 
//         bg-linear-to-r from-purple-500 via-red-500 to-orange-600 
//         bg-clip-text text-transparent">
//              Login
//            </h2>

//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="border border-gray-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//           required
//         />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="border border-gray-300 p-3 w-full mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//           required
//         />

//         <button
//           type="submit"
//           className="bg-linear-to-r from-orange-500 to-pink-600 text-white font-semibold w-full py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         <p className="text-center text-sm text-gray-600 mt-4">
//           Don’t have an account?{" "}
//           <a href="#" className="text-pink-600 font-medium hover:underline">
//             Sign Up
//           </a>
//         </p>
//       </form>
//     </div>

//      {/* fooder */}

//           <footer className="bg-[#0a1425] py-4  text-white w-full overflow-hidden">
//                 {/* Top Contact Info */}
//                 <div className="bg-orange-500 py-6 px-4 md:py-8 md:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-b-2xl">
//                   {/* Address */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaMapMarkerAlt className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">Address</p>
//                       <p className="text-white/90 text-xs md:text-sm">
//                         4648 Rocky Road Philadelphia
//                       </p>
//                     </div>
//                   </div>
          
//                   {/* Email */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaEnvelope className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">Send Email</p>
//                       <p className="text-white/90 text-xs md:text-sm">info@example.com</p>
//                     </div>
//                   </div>
          
//                   {/* Phone */}
//                   <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
//                     <FaPhoneAlt className="text-3xl min-w-8" />
//                     <div>
//                       <p className="font-semibold text-sm md:text-base">
//                         Call Emergency
//                       </p>
//                       <p className="text-white/90 text-xs md:text-sm">+88 0123 654 99</p>
//                     </div>
//                   </div>
//                 </div>
          
//                 {/* Main Footer Section */}
//                 <div className="py-10 px-4 md:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
//                   {/* Logo & About */}
//                   <div>
//                     <div className="flex items-center gap-2 mb-4">
//                       <img
//                         src="https://gramentheme.com/html/fresheat/assets/img/logo/logoWhite.svg"
//                         alt="Fresheat Logo"
//                         onClick={() => navigate("/")}
//                          className="w-32 md:w-36"
//                       />
//                     </div>
//                     <p className="text-gray-400 text-sm leading-relaxed mb-4">
//                       Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
//                       lacinia curabitur lacinia mollis.
//                     </p>
//                     <div className="flex gap-3 mt-4">
//                       {[
//                         <FaFacebookF />,
//                         <FaTwitter />,
//                         <FaLinkedinIn />,
//                         <FaYoutube />,
//                       ].map((icon, i) => (
//                         <a
//                           key={i}
//                           href="#"
//                           className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition rounded-md"
//                         >
//                           {icon}
//                         </a>
//                       ))}
//                     </div>
//                   </div>
          
//                   {/* Quick Links */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Quick Links
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <ul className="space-y-2 text-gray-400 text-sm">
//                       {[
//                         "About Us",
//                         "Our Gallery",
//                         "Our Blogs",
//                         "FAQ’s",
//                         "Contact Us",
//                       ].map((item, i) => (
//                         <li
//                           key={i}
//                           className="flex items-center gap-2 hover:text-orange-500 transition"
//                         >
//                           <FaAngleRight /> {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
          
//                   {/* Our Menu */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Our Menu
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <ul className="space-y-2 text-gray-400 text-sm">
//                       {[
//                         "Burger King",
//                         "Pizza King",
//                         "Fresh Food",
//                         "Vegetable",
//                         "Desserts",
//                       ].map((item, i) => (
//                         <li
//                           key={i}
//                           className="flex items-center gap-2 hover:text-orange-500 transition"
//                         >
//                           <FaAngleRight /> {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
          
//                   {/* Contact Us */}
//                   <div>
//                     <h3 className="font-bold text-lg mb-4 relative">
//                       Contact Us
//                       <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
//                     </h3>
//                     <p className="text-gray-400 text-sm">
//                       Monday – Friday:{" "}
//                       <span className="text-white font-semibold">8am – 4pm</span>
//                     </p>
//                     <p className="text-gray-400 text-sm mb-4">
//                       Saturday:{" "}
//                       <span className="text-white font-semibold">8am – 12am</span>
//                     </p>
          
//                     <div className="flex mb-3">
//                       <input
//                         type="email"
//                         placeholder="Your email address"
//                         className="p-3 w-full rounded-l-md text-black bg-white text-sm outline-none"
//                       />
//                       <button className="bg-orange-500 px-4 rounded-r-md text-white font-bold hover:bg-orange-600 transition">
//                         →
//                       </button>
//                     </div>
          
//                     <label className="text-gray-400 text-xs flex items-start gap-2 leading-snug">
//                       <input type="checkbox" className="mt-0.5" />
//                       <span>
//                         I agree to the{" "}
//                         <a href="#" className="text-orange-500 underline">
//                           Privacy Policy
//                         </a>
//                       </span>
//                     </label>
//                   </div>
//                 </div>
          
//                 {/* Bottom Section */}
//                 <div className="bg-[#eb0029] text-white py-8 px-3 text-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
//                   <p>© All Copyright 2024 by FreshEat</p>
//                   <button className="hover:underline">Terms & Condition</button>
//                   <button className="hover:underline">Privacy Policy</button>
//                 </div>
//               </footer>
//     </>
//   );
// };

// export default Login;


import React, { useState } from "react";

import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api";

import axios from "axios";
import { toast } from "react-toastify";


const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("avinashdubey2211@gmail.com");
  const [password, setPassword] = useState("2A729@@A27@AI");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    // if (!phone) return setMessage("Please enter your phone number first!");
    // setLoading(true);
    // setMessage("Sending OTP...");

    try{

      const response= await axios.post("https://m1blog.aaragroups.com/send-otp/", {phone:phone},{
        headers:{
          Authorization:"Token d4334b14d53ee532135a735bf3dea737ccd328aa"
        }
      });

      //  toast.success(response?.data?.message||"otp send succesfully")

      if(response?.data?.response_code===200){

        alert(response?.data?.message)

      }

      else{
         alert(response?.data?.message)
      }
    }

    catch(e){
      console.log(e)
    }
  
  };

  // Login Function
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("Logging in...");

    try {
      const res = await loginUser({ email, password });
      console.log("✅ Login Success:", res);
      setMessage("✅ Login successful! Token: " + res.token);
      alert("Login successful! Token: " + res.token);
    } catch (err) {
      setMessage("❌ Invalid credentials");
      alert("❌ Invalid credentials");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Main Login Section */}
      <div className="flex items-center justify-center min-h-[80vh] bg-linear-to-r from-orange-400 via-pink-500 to-red-500">
        <form
          onSubmit={handleLogin}
          className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-96 border border-white/50"
        >
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/logo/logo.svg"
              alt="Logo"
              className="h-12 sm:h-14 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-3xl text-center font-bold mb-6 bg-linear-to-r from-purple-500 via-red-500 to-orange-600 bg-clip-text text-transparent">
            Login
          </h2>

          {/* Email */}
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-gray-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* OTP Field or Send Button */}
          {!otpSent ? (
            <button
              onClick={handleSendOtp}
              className="bg-linear-to-r from-purple-500 to-orange-500 text-white font-semibold w-full py-2 rounded-lg shadow-md hover:scale-[1.02] transition-all mb-4"
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          ) : (
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border border-gray-300 p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="bg-linear-to-r from-orange-500 to-pink-600 text-white font-semibold w-full py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Status Message */}
          {message && (
            <p className="text-center text-sm text-gray-700 mt-4">{message}</p>
          )}

          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{" "}
            <a href="#" className="text-pink-600 font-medium hover:underline">
              Sign Up
            </a>
          </p>
        </form>
      </div>

    </>
  );
};

export default Login;
