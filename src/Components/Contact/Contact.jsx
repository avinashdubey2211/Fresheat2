

import React from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaAngleRight,
} from "react-icons/fa";

const Contact = () => {
  const infoCards = [
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/icon/location.png",
      title: "Our Address",
      text: "4517 Washington Ave. Manchester, Kentucky 39495",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/icon/gmail.png",
      title: "Email Us",
      text: "info@example.com\nEmail us anytime for any kind of query.",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/icon/phone.png",
      title: "Hotline",
      text: "Hot: +208-666-01112\n24/7/365 priority Live Chat and ticketing support.",
    },
    {
      img: "https://gramentheme.com/html/fresheat/assets/img/icon/clock.png",
      title: "Opening Hour",
      text: "Sunday–Fri: 9 AM – 6 PM\nSaturday: 9 AM – 4 PM",
    },
  ];

  return (
    <>
      {/* 🟥 Hero Section */}
      <section
        className="relative h-[40vh] md:h-[50vh] bg-cover bg-center flex flex-col items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://gramentheme.com/html/fresheat/assets/img/bg/breadcumb.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Contact</h1>
          <p className="mt-3 text-base sm:text-lg">
            Home / <span className="text-orange-400">Contact Us</span>
          </p>
        </div>
      </section>

      {/* 🟧 Info Cards Section */}
      <section className="bg-[#f8f6f2] py-12 sm:py-14 px-4 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card, i) => (
            <div
              key={i}
              className="bg-white shadow-md hover:shadow-lg rounded-2xl p-6 text-center transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#eb0029] mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base whitespace-pre-line leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 🟨 Contact Form Section */}
      <section className="bg-[#f8f6f2] py-12 sm:py-16 px-4 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src="https://gramentheme.com/html/fresheat/assets/img/contact/contactThumb2_1.png"
              alt="Contact Illustration"
              className="w-full max-w-sm sm:max-w-md rounded-2xl shadow-md"
            />
          </div>

          {/* Right Form */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#eb0029] mb-6">
              Get in Touch
            </h2>

            <form className="space-y-5">
              {/* Name */}
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#eb0029] outline-none text-sm sm:text-base"
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#eb0029] outline-none text-sm sm:text-base"
              />
                
  {/* Password */}
  <input
    type="password"
    placeholder="Password"
    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#eb0029] outline-none text-sm sm:text-base"
  />
              {/* Phone */}
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#eb0029] outline-none text-sm sm:text-base"
              />

              {/* Message */}
              <textarea
                placeholder="Write your message here..."
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#eb0029] outline-none text-sm sm:text-base"
              ></textarea>

              {/* Description */}
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                Collaboratively formulate principle capital. Progressively evolve user.
              </p>

              {/* Button */}
              <button
                type="submit"
                className="bg-[#eb0029] text-white px-6 py-3 rounded-md font-semibold hover:bg-orange-600 transition-all duration-300 w-full sm:w-auto"
              >
                SUBMIT NOW
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 🗺️ Map Section */}
      <div className="w-full h-[60vh] sm:h-[70vh]">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.085621709779!2d-122.42067928468127!3d37.778519779758074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c7a8a1a0b%3A0x93b9df3e0f93f6df!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1697048084340!5m2!1sen!2sus"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0"
        ></iframe>
      </div>


      <footer className="bg-[#0a1425] py-4  text-white w-full overflow-hidden">
            {/* Top Contact Info */}
            <div className="bg-orange-500 py-6 px-4 md:py-8 md:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-b-2xl">
              {/* Address */}
              <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
                <FaMapMarkerAlt className="text-3xl min-w-8" />
                <div>
                  <p className="font-semibold text-sm md:text-base">Address</p>
                  <p className="text-white/90 text-xs md:text-sm">
                    4648 Rocky Road Philadelphia
                  </p>
                </div>
              </div>
      
              {/* Email */}
              <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
                <FaEnvelope className="text-3xl min-w-8" />
                <div>
                  <p className="font-semibold text-sm md:text-base">Send Email</p>
                  <p className="text-white/90 text-xs md:text-sm">info@example.com</p>
                </div>
              </div>
      
              {/* Phone */}
              <div className="flex items-start md:items-center gap-4 w-full md:w-auto">
                <FaPhoneAlt className="text-3xl min-w-8" />
                <div>
                  <p className="font-semibold text-sm md:text-base">
                    Call Emergency
                  </p>
                  <p className="text-white/90 text-xs md:text-sm">+88 0123 654 99</p>
                </div>
              </div>
            </div>
      
            {/* Main Footer Section */}
            <div className="py-10 px-4 md:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Logo & About */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <img
                    src="https://gramentheme.com/html/fresheat/assets/img/logo/logoWhite.svg"
                    alt="Fresheat Logo"
                    className="w-32 md:w-36"
                  />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
                  lacinia curabitur lacinia mollis.
                </p>
                <div className="flex gap-3 mt-4">
                  {[
                    <FaFacebookF />,
                    <FaTwitter />,
                    <FaLinkedinIn />,
                    <FaYoutube />,
                  ].map((icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-9 h-9 border border-gray-500 flex items-center justify-center hover:bg-orange-500 transition rounded-md"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
      
              {/* Quick Links */}
              <div>
                <h3 className="font-bold text-lg mb-4 relative">
                  Quick Links
                  <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
                </h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {[
                    "About Us",
                    "Our Gallery",
                    "Our Blogs",
                    "FAQ’s",
                    "Contact Us",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 hover:text-orange-500 transition"
                    >
                      <FaAngleRight /> {item}
                    </li>
                  ))}
                </ul>
              </div>
      
              {/* Our Menu */}
              <div>
                <h3 className="font-bold text-lg mb-4 relative">
                  Our Menu
                  <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
                </h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  {[
                    "Burger King",
                    "Pizza King",
                    "Fresh Food",
                    "Vegetable",
                    "Desserts",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 hover:text-orange-500 transition"
                    >
                      <FaAngleRight /> {item}
                    </li>
                  ))}
                </ul>
              </div>
      
              {/* Contact Us */}
              <div>
                <h3 className="font-bold text-lg mb-4 relative">
                  Contact Us
                  <span className="block w-10 h-0.5 bg-orange-500 mt-1"></span>
                </h3>
                <p className="text-gray-400 text-sm">
                  Monday – Friday:{" "}
                  <span className="text-white font-semibold">8am – 4pm</span>
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  Saturday:{" "}
                  <span className="text-white font-semibold">8am – 12am</span>
                </p>
      
                <div className="flex mb-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="p-3 w-full rounded-l-md text-black bg-white text-sm outline-none"
                  />
                  <button className="bg-orange-500 px-4 rounded-r-md text-white font-bold hover:bg-orange-600 transition">
                    →
                  </button>
                </div>
      
                <label className="text-gray-400 text-xs flex items-start gap-2 leading-snug">
                  <input type="checkbox" className="mt-0.5" />
                  <span>
                    I agree to the{" "}
                    <a href="#" className="text-orange-500 underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>
            </div>
      
            {/* Bottom Section */}
            <div className="bg-[#eb0029] text-white py-8 px-3 text-sm flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
              <p>© All Copyright 2024 by FreshEat</p>
              <button className="hover:underline">Terms & Condition</button>
              <button className="hover:underline">Privacy Policy</button>
            </div>
          </footer>
    </>
  );
};

export default Contact;
