import React from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";

// ✅ Import local JSON
import productsData from "../products.generated.json";

function Shop() {
  const location = useLocation();

  // ✅ Work on copy of JSON data
  let products = [...productsData];

  // ✅ Read URL queries
  const query = new URLSearchParams(location.search);
  const categoryParam = query.get("category");
  const comingSoon = query.get("coming");
  const searchParam = query.get("search");

  // ✅ Category filter (case insensitive)
  if (categoryParam) {
    products = products.filter(
      (p) => p.category.toLowerCase() === categoryParam.toLowerCase()
    );
  }

  // ✅ Search filter
  if (searchParam) {
    products = products.filter((p) =>
      p.title.toLowerCase().includes(searchParam.toLowerCase())
    );
  }

  return (
    <div className="px-4 md:px-16 lg:px-24 py-10 bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Shop Products</h2>

      {/* Coming Soon */}
      {comingSoon && (
        <p className="text-center text-gray-600 mb-4 text-lg">
          Category <strong>{comingSoon}</strong> coming soon 🚧
        </p>
      )}

      {/* Search Header */}
      {searchParam && (
        <p className="text-center text-gray-600 mb-4">
          Showing results for: <strong>{searchParam}</strong>
        </p>
      )}

      {/* Category Header */}
      {categoryParam && (
        <p className="text-center text-gray-600 mb-4">
          Category: <strong>{categoryParam}</strong>
        </p>
      )}

      {/* No Results */}
      {products.length === 0 ? (
        <div className="text-center text-gray-500 text-lg py-10">
          No products found 😔
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Shop;
