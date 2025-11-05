import React from "react";
import InfoSection from "../components/InfoSection";
import CategorySection from "../components/CategorySection";
import ProductCard from "../components/ProductCard";
import { Categories } from "../assets/MockData";
import { useNavigate } from "react-router-dom";

// ✅ Import generated products JSON
import productsData from "../products.generated.json";
import BannerCarousel from "../components/BannerCarousel";

function Home() {
  const navigate = useNavigate();

  // ✅ Map display category name -> JSON category key
  const categoryMap = {
    "Grocery Items": "Groceryitems",
    Earbuds: "earbuds",
    "Fridge & AC": "fridge&AC",
    "Home & Furniture": "home&furnitures",
    Jewellery: "jwellery",
    "Kids Wear": "kids",
    "Kids Toys": "kids toys",
    Laptops: "laptop",
    Medicines: "medicine",
    "Men Shoes": "mens_shoes",
    "Men Clothing": "mens_wear",
    "Mobiles & Cameras": "mobile&camera",
    Printers: "printers",
    Speakers: "speaker",
    "Sports Items": "sportsitems",
    Stabilizers: "stabilizers",
    "Women Clothing": "womenswear",
  };

  // ✅ Take first 8 products for Home page display
  const topProducts = productsData.slice(0, 8);

  const handleCategoryClick = (cat) => {
    const apiCat = categoryMap[cat];

    if (!apiCat) return;

    navigate(`/shop?category=${encodeURIComponent(apiCat)}`);
  };

  return (
    <div>
      <div className="bg-white mt-4 px-4 md:px-16 lg:px-24 ">
        {/* HERO + CATEGORY SECTION */}
        <div className="container mx-auto flex flex-col md:flex-row gap-6 h-[420px] md:h-[520px]">
          {/* CATEGORY SIDEBAR */}
          <div className="w-full md:w-3/12 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)] overflow-hidden flex flex-col">
            <div className="bg-black text-white text-sm font-semibold px-4 py-3 tracking-wide">
              SHOP BY CATEGORIES
            </div>

            <ul className="flex-1 overflow-y-auto p-4 space-y-4">
              {Categories.map((cat, i) => (
                <li
                  key={i}
                  onClick={() => handleCategoryClick(cat)}
                  className="group flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-black cursor-pointer transition-all relative"
                >
                  <span className="absolute left-0 w-1 h-0 bg-black rounded-full group-hover:h-4 transition-all"></span>
                  <div className="w-2 h-2 border border-black rounded-full"></div>
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* HERO BANNER */}
          <div className="w-full md:w-9/12 relative rounded-2xl overflow-hidden flex items-center justify-center bg-gray-200">
            <img
              src="/images/HeroImage.png"
              alt="Hero"
              className="w-full h-full object-cover md:object-contain opacity-90"
            />

            <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-transparent"></div>

            <div className="absolute left-6 md:left-12 top-5 md:top-28 z-10">
              <p className="text-gray-300 text-xs md:text-sm uppercase tracking-widest mb-2">
                E-Mall
              </p>

              <h1 className="text-white text-xl md:text-6xl font-bold leading-tight drop-shadow">
                Discover the Best <br /> Fashion & Lifestyle
              </h1>

              <p className="text-gray-200 mt-3 text-xs md:text-lg font-medium">
                Thousands of Premium Products
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-2 bg-red-500 text-white px-8 py-2 md:py-3 rounded-xl hover:bg-black transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
        <BannerCarousel />
        {/* INFO SECTION */}
        <div className="mt-10">
          <InfoSection />
        </div>

        {/* CATEGORY SECTION */}
        <div className="mt-10">
          <CategorySection />
          {/* PRODUCT GRID */}
          <h2 className="text-xl font-bold mt-12 mb-4 text-center">
            Top Deals for You
          </h2>
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
              {topProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </div>

        <div className="mb-16"></div>
      </div>
    </div>
  );
}

export default Home;
