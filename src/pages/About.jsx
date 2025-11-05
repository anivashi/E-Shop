import React from "react";

export default function About() {
  return (
    <div className="px-4 md:px-16 lg:px-24 py-10 bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">About Us</h2>

      <div className="max-w-3xl mx-auto text-gray-600 leading-relaxed space-y-4 text-sm md:text-base">
        <p>
          Welcome to <span className="font-semibold text-gray-800">SummuSuchchu Mall</span> — 
          your trusted online shopping destination! We are committed to bringing you
          a seamless, fun, and secure shopping experience with a wide range of high-quality
          products across multiple categories.
        </p>

        <p>
          Our journey started with a simple belief — that everyone deserves easy access to
          premium products at affordable prices. Whether you're looking for electronics,
          fashion, beauty products, sports essentials, or home goods, we carefully curate
          items that deliver value and reliability.
        </p>

        <p>
          We work with trusted suppliers and quality-checked sellers to ensure 
          every purchase meets your expectations. Our mission is to bring the best 
          online shopping experience right to your fingertips.
        </p>

        <p className="font-semibold text-gray-800 mt-4">
          Why Shop With Us?
        </p>

        <ul className="list-disc pl-5 space-y-1">
          <li>Wide product variety</li>
          <li>Secure & fast checkout</li>
          <li>Safe & tracked delivery</li>
          <li>Customer-first support policy</li>
        </ul>

        <p className="mt-4">
          Thank you for choosing us — we’re happy to have you here!  
          <br />
          <span className="font-semibold text-gray-800">Happy Shopping 😊</span>
        </p>
      </div>
    </div>
  );
}
