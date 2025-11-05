import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaStar } from "react-icons/fa";

const TestimonialSection = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="relative w-full bg-black text-white flex flex-col md:flex-row items-center justify-center py-12 px-4 md:px-16 overflow-hidden">
      {/* Left side - Background with Play button */}
      <div className="relative w-full md:w-1/2 h-[300px] md:h-[500px] rounded-2xl overflow-hidden">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/testimonial/testimonialThumb1_1.png"
          alt="Testimonial Background"
          className="w-full h-full object-cover"
        />
        {/* Play button overlay */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <button
            onClick={() => setShowVideo(true)}
            className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-white text-white text-3xl md:text-4xl flex items-center justify-center bg-white/20 backdrop-blur-md hover:bg-orange-500 transition"
          >
            <FaPlay />
          </button>
        </motion.div>
      </div>

      {/* Right side - Testimonial box */}
      <div className="relative w-full md:w-1/2 bg-white text-gray-700 rounded-2xl mt-6 md:mt-0 md:ml-8 p-6 md:p-10 shadow-lg">
        <div className="flex items-center mb-4">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/testimonial/testimonialProfile1_1.png"
            alt="User"
            className="w-14 h-14 rounded-full mr-4"
          />
          <div>
            <h3 className="font-bold text-lg text-gray-900">Albert Flores</h3>
            <p className="text-sm text-gray-500">Web Designer</p>
            <div className="flex text-yellow-500 mt-1">
              {[...Array(4)].map((_, i) => (
                <FaStar key={i} />
              ))}
              <FaStar className="text-gray-300" />
            </div>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">
          Penatibus magnis dis parturient montes nascetur ridiculus mus. Ut id
          lorem ac enim the vestibulum blandit nec sit amet felis. Fusce quis
          diam odio. Cras mattis mi quis tincidunt.
        </p>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative w-[90%] md:w-[70%] h-[60vh] bg-black rounded-xl overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/f2Gzr8sAGB8?autoplay=1"
              title="Testimonial Video"
              className="w-full h-full"
              allow="autoplay; encrypted-media"
            ></iframe>
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-3 right-3 bg-white text-black px-3 py-1 rounded-full text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialSection;