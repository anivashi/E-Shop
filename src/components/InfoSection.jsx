import React from "react";
import { motion } from "framer-motion";
import infoItems from "../constants/infoItems";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function InfoSection() {
  return (
    <div className="bg-white">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 px-4"
      >
        {infoItems.map((info, index) => (
          <motion.div
            key={index}
            variants={item}  // ✅ Correct variant reference
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex flex-col items-center text-center p-4 sm:p-6 lg:p-8 rounded-2xl
            bg-white/80 backdrop-blur-sm border border-gray-200 shadow-[0_0_20px_rgba(0,0,0,0.05)]
            hover:shadow-[0_6px_35px_rgba(0,0,0,0.12)] cursor-pointer"
          >
            {/* Icon */}
            <div className="text-black text-4xl mb-3 sm:mb-4">
              {info.icon}
            </div>

            {/* Title */}
            <h3 className="text-base sm:text-lg font-semibold tracking-wide text-gray-900">
              {info.title}
            </h3>

            {/* Description */}
            <p className="mt-1 sm:mt-2 text-gray-600 text-xs sm:text-sm leading-relaxed">
              {info.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default InfoSection;
