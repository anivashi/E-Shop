import React from "react";
import { useNavigate } from "react-router-dom";
import products from "../products.generated.json";

function CategorySection() {
  const navigate = useNavigate();

  // ✅ Extract unique categories + image
  const categories = Object.values(
    products.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {
          title: item.category.replace(/[-_]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          image: item.image,
          category: item.category
        };
      }
      return acc;
    }, {})
  );

  const handleCategoryClick = (cat) => {
    navigate(`/shop?category=${encodeURIComponent(cat)}`);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
        {categories.map((cat) => (
          <div
            key={cat.title}
            onClick={() => handleCategoryClick(cat.category)}
            className="group cursor-pointer flex flex-col items-center"
          >
            {/* Category Image */}
            <div className="w-full h-40 rounded-xl overflow-hidden bg-gray-100">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-all duration-500"
              />
            </div>

            {/* Title */}
            <div className="text-center mt-3">
              <h2 className="text-lg font-semibold">{cat.title}</h2>
              <p className="text-gray-500 text-sm group-hover:text-black transition">
                View All
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;
