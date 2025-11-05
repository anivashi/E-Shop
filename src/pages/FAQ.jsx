import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    q: "How long does delivery take?",
    a: "Delivery usually takes 3–7 business days depending on your location.",
  },
  {
    q: "Do you offer Cash On Delivery (COD)?",
    a: "Yes, COD is available on most products across India.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order ships, a tracking link will be shared via email / SMS.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 7-day return policy on most items if the product is unused and in original packaging.",
  },
  {
    q: "Are all products authentic?",
    a: "Yes! We only sell 100% genuine and verified products.",
  },
  {
    q: "How do I contact support?",
    a: "You can email us at support@summusuchchu.com or call toll-free 1800-123-009.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="px-4 md:px-16 lg:px-24 py-10 bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>

      <div className="max-w-2xl mx-auto space-y-4">
        {faqData.map((item, idx) => (
          <div key={idx} className="border rounded-lg p-4 shadow-sm">
            <button
              className="flex justify-between items-center w-full text-left"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <span className="font-medium text-gray-800">{item.q}</span>
              {openIndex === idx ? <FaChevronUp /> : <FaChevronDown />}
            </button>

            {openIndex === idx && (
              <p className="text-gray-600 mt-2 text-sm">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
