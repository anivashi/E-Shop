import { FaShippingFast, FaHeadset, FaUndo, FaShieldAlt, FaTags } from "react-icons/fa";

const infoItems = [
  {
    icon: <FaShippingFast className="text-3xl text-red-600" />,
    title: "Free Shipping",
    description: "Get your orders delivered with no extra cost",
  },
  {
    icon: <FaHeadset className="text-3xl text-blue-600" />,
    title: "Support 24/7",
    description: "We're here to help you anytime, anywhere",
  },
  {
    icon: <FaUndo className="text-3xl text-green-600" />,
    title: "100% Money Back",
    description: "Full refund if you're not satisfied with your order",
  },
  {
    icon: <FaShieldAlt className="text-3xl text-yellow-600" />,
    title: "Secure Payment",
    description: "Your transactions are safe & encrypted",
  },
  {
    icon: <FaTags className="text-3xl text-purple-600" />,
    title: "Best Deals",
    description: "Exclusive offers & premium quality products",
  },
];

export default infoItems;


