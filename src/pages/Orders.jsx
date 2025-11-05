import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Orders() {
  const { user } = useAuth();

  const orders = user?.orders || [];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Your Orders</h2>

      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <p className="text-gray-600 mb-2">You haven't ordered anything yet.</p>
          <Link to="/shop" className="text-blue-600 font-medium underline">
            Shop Now →
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-5 bg-white shadow">

              <div className="flex justify-between mb-3 text-sm text-gray-700">
                <p><strong>Order ID:</strong> {order.id}</p>
                <p><strong>Date:</strong> {order.date}</p>
              </div>

              <p className="mb-2 text-sm">
                <strong>Status:</strong>{" "}
                <span className="text-yellow-600 font-medium">{order.status}</span>
              </p>

              <div className="space-y-2 text-sm">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b pb-1"
                  >
                    <span>{item.title} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-3 mt-3 border-t font-semibold text-gray-800">
                <span>Total:</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
