import React from "react";
import { Link } from "react-router-dom";
import Confetti from "react-confetti";
import { motion } from "framer-motion";

const OrderSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4 bg-gray-50">

      {/* Confetti Animation */}
      <Confetti numberOfPieces={300} recycle={false} />

      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center text-4xl shadow-lg"
      >
        ✅
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold mt-6 text-gray-900"
      >
        Order Placed Successfully!
      </motion.h2>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-3 text-gray-600 text-lg max-w-lg"
      >
        Your order has been received and is being processed.  
        It will be dispatched soon! 🚚  
        Tracking details will be shared shortly.  
        <br /> <br />
        <span className="font-semibold text-gray-800">
          Thank you for shopping with us — Happy Shopping! 🛍️✨
        </span>
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4 mt-8"
      >
        <Link to="/">
          <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition">
            Go to Home 🏠
          </button>
        </Link>

        <Link to="/orders">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            View Orders 📦
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
