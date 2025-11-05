import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const { items, totalPrice, totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-lg">Your cart is empty</p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white shadow p-4 rounded-lg mb-4"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-20 h-20 object-cover rounded"
            />

            {/* Product Details */}
            <div className="flex-1 ml-4">
              <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
              <p className="text-gray-700 text-lg font-bold">₹{item.price}</p>

              {/* Qty Buttons */}
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  -
                </button>

                <span className="font-bold">{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQty(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))
      )}

      {/* Summary */}
      {items.length > 0 && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-bold">Cart Summary</h3>
          <p>Total Items: {totalQuantity}</p>
          <p className="font-bold">Total Price: ₹{totalPrice.toFixed(2)}</p>
        </div>
      )}

      {items.length > 0 && (
        <Link to="/checkout">
          <button className="mt-3 bg-black text-white w-full py-2 rounded-lg hover:bg-gray-900 transition">
            Proceed to Checkout
          </button>
        </Link>
      )}
    </div>
  );
};

export default Cart;
