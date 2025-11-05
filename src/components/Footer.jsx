import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import toast from "react-hot-toast";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    const isValid =
      typeof email === "string" &&
      email.trim().length > 3 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      toast.error("Please enter a valid email");
      return;
    }

    toast.success("Subscribed successfully! 🎉");
    setEmail("");
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand / Intro */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">E-Mall</h2>
          <p className="text-gray-400 text-sm leading-6">
            Your trusted online marketplace for high-quality products and a smooth shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white">Shop</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Customer Support</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shipping" className="hover:text-white">Shipping Policy</Link></li>
            <li><Link to="/returns" className="hover:text-white">Return Policy</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Stay Updated</h3>
          <p className="text-sm text-gray-400 mb-3">
            Subscribe to get the latest offers & updates.
          </p>

          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full rounded-l-md bg-gray-800 border border-gray-700 text-sm outline-none focus:ring-1 focus:ring-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded-r-md text-sm hover:bg-red-700"
            >
              Subscribe
            </button>
          </form>

          {/* Social Media */}
          <div className="flex gap-4 mt-5 text-lg">
            <a href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white">
              <FaInstagram />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter (X)" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="https://youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <hr className="border-gray-700 mt-10 mb-4" />
      <p className="text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} E-Mall. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
