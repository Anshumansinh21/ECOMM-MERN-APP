// src/Pages/Checkout.jsx
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api/orders";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    try {
      const userId = user ? user.id : "Guest User";
      const userName = user ? user.name : "Guest User";

      const orderData = {
        user: userId,
        items: cart.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          price: item.price,
        })),
        totalPrice,
        shippingAddress: {
          ...address,
          fullName: address.fullName || userName,
        },
      };

      const res = await axios.post(API_URL, orderData);
      clearCart();
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      console.error("Order placement failed", err);
      alert("Failed to place order. Please try again.");
    }
  };

  useEffect(() => {
    if (user) {
      setAddress((prev) => ({
        ...prev,
        fullName: user.name || "",
      }));
    }
  }, [user]);

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Shipping Form */}
      <div className="md:col-span-2 bg-white shadow-md rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">Shipping Details</h1>

        <div className="grid gap-4">
          {["fullName", "address", "city", "postalCode", "country"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={
                field === "fullName"
                  ? "Full Name"
                  : field.charAt(0).toUpperCase() + field.slice(1)
              }
              value={address[field]}
              onChange={handleChange}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 shadow-md rounded-xl p-6 h-fit">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty 🛒</p>
        ) : (
          <>
            <ul className="divide-y divide-gray-200 mb-4">
              {cart.map((item) => (
                <li key={item._id} className="flex justify-between py-3">
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity} × ${item.price}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center mb-6">
              <p className="text-lg font-bold">Total</p>
              <p className="text-lg font-bold text-green-600">
                ${totalPrice.toFixed(2)}
              </p>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={cart.length === 0}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}
