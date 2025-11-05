import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const { user, addAddress, addOrder } = useAuth();
  const { items, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Default saved address (first one)
  const defaultAddr = user?.addresses?.length > 0 ? user.addresses[0] : {};

  // ✅ Prefill form data
  const [form, setForm] = useState({
    fullName: defaultAddr.fullName || user?.name || "",
    email: user?.email || "",
    phone: defaultAddr.phone || "",
    address: defaultAddr.address || "",
    city: defaultAddr.city || "",
    state: defaultAddr.state || "",
    postalCode: defaultAddr.postalCode || "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loadingPincode, setLoadingPincode] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  // ✅ Input handler
  const handleChange = (e) => {
    let { name, value } = e.target;

    // Only digits for phone & pincode
    if ((name === "phone" || name === "postalCode") && !/^\d*$/.test(value))
      return;

    if (name === "phone" && value.length > 10) return;
    if (name === "postalCode" && value.length > 6) return;

    setForm({ ...form, [name]: value });
  };

  // ✅ Fetch city & state via pincode
  const fetchPincode = async () => {
    const pin = form.postalCode;
    if (pin.length !== 6) {
      setPincodeError("Enter 6 digit pincode");
      return;
    }

    setLoadingPincode(true);
    setPincodeError("");

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();

      if (data[0].Status === "Success") {
        const info = data[0].PostOffice[0];
        setForm({
          ...form,
          city: info.District,
          state: info.State,
        });
      } else setPincodeError("Pincode not found");
    } catch {
      setPincodeError("Error fetching location");
    }
    setLoadingPincode(false);
  };

  // ✅ Place Order
  const handleCheckout = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.fullName || !form.email || !form.phone || !form.address || !form.city) {
      alert("Please fill all fields");
      return;
    }

    // Order object
    const orderData = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items,
      totalPrice,
      totalQuantity,
      status: "Processing",
      paymentMethod,
      shipping: form,
    };

    // ✅ Save address only if not duplicate
    if (!user.addresses?.some(a =>
      a.address === form.address &&
      a.postalCode === form.postalCode &&
      a.phone === form.phone
    )) {
      addAddress(form);
    }

    addOrder(orderData);
    dispatch(clearCart());
    navigate("/order-success");
  };

  if (!items.length) {
    return (
      <div className="text-center mt-20 text-lg">
        Your cart is empty.{" "}
        <Link to="/shop" className="text-blue-600">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4 py-10">
      
      {/* LEFT */}
      <form onSubmit={handleCheckout} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Shipping Details</h2>

        <input name="fullName" placeholder="Full Name" className="w-full border p-2 mb-3 rounded"
          value={form.fullName} onChange={handleChange} />

        <input name="email" type="email" placeholder="Email" className="w-full border p-2 mb-3 rounded"
          value={form.email} onChange={handleChange} />

        <input name="phone" type="tel" placeholder="Phone (10 digits)" className="w-full border p-2 mb-3 rounded"
          value={form.phone} onChange={handleChange} maxLength={10} />

        <input name="address" placeholder="Address" className="w-full border p-2 mb-3 rounded"
          value={form.address} onChange={handleChange} />

        <div className="flex gap-2">
          <input name="postalCode" placeholder="Pincode" className="w-full border p-2 mb-3 rounded"
            value={form.postalCode} onChange={handleChange} onBlur={fetchPincode} />
          <button type="button" onClick={fetchPincode}
            className="bg-black text-white px-3 rounded">{loadingPincode ? "..." : "Find"}</button>
        </div>

        {pincodeError && <p className="text-red-600 mb-2 text-sm">{pincodeError}</p>}

        <input name="city" placeholder="City" className="w-full border p-2 mb-3 rounded bg-gray-100"
          value={form.city} readOnly />

        <input name="state" placeholder="State" className="w-full border p-2 mb-3 rounded bg-gray-100"
          value={form.state} readOnly />

        <h2 className="text-xl font-bold mt-4 mb-2">Payment Method</h2>

        {["cod", "upi", "card", "netbanking"].map((val) => (
          <label key={val} className="flex items-center gap-2 border p-2 rounded mb-2">
            <input type="radio" checked={paymentMethod === val} onChange={() => setPaymentMethod(val)} />
            {val === "cod" ? "Cash on Delivery" :
             val === "upi" ? "UPI / GooglePay / PhonePe" :
             val === "card" ? "Debit / Credit Card" :
             "Net Banking / Others"}
          </label>
        ))}

        <button className="w-full bg-black text-white py-2 rounded mt-4 hover:bg-gray-900">
          Place Order
        </button>
      </form>

      {/* RIGHT */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        {items.map((item) => (
          <div key={item.id} className="flex justify-between border-b pb-2 mb-2">
            <span>{item.title} × {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>  
        ))}

        <div className="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>

        <Link to="/cart" className="text-blue-600 mt-4 block underline text-sm">
          Back to Cart
        </Link>
      </div>
    </div>
  );
}
