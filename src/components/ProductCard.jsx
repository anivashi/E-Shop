import { useDispatch, useSelector } from "react-redux";
import { addToCart, increaseQty, decreaseQty } from "../redux/cartSlice";
import StarRating from "./StarRating";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  if (!product) return null;

  const inCart = cartItems.find((item) => item.id === product.id);
  const quantity = inCart?.quantity || 0;

  // ✅ Safely extract rating value (supports number or object)
  const ratingValue =
    typeof product.rating === "object"
      ? product.rating.rate
      : product.rating || 4;

  return (
    <div className="group bg-white rounded-xl border shadow-sm hover:shadow-xl transition p-4 ">

      {/* Image */}
      <div className="max-w-full overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image || "/placeholder.png"}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-sm mt-3 line-clamp-2 min-h-[38px]">
        {product.title}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-2 mt-1 text-sm">
        <StarRating rating={ratingValue} />
        <span className="text-gray-500 text-xs">{ratingValue}</span>
      </div>

      {/* Price */}
      <p className="text-xl font-bold text-gray-900 mt-2">₹{product.price}</p>

      {/* Quantity Controls */}
      {quantity > 0 ? (
        <div className="flex items-center justify-between mt-4 border rounded-lg">
          <button
            onClick={() => dispatch(decreaseQty(product.id))}
            className="px-3 py-2 text-lg font-bold"
          >
            -
          </button>

          <span className="font-semibold">{quantity}</span>

          <button
            onClick={() => dispatch(increaseQty(product.id))}
            className="px-3 py-2 text-lg font-bold"
          >
            +
          </button>
        </div>
      ) : (
        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-black text-white w-full py-2 rounded-lg mt-4 hover:bg-gray-900 transition"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}
