// src/Pages/OrderHistory.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api/orders";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;

      try {
        const res = await axios.get(`${API_URL}/user/${user.id}`);
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) return <div className="p-6 text-center text-lg">Loading...</div>;
  if (!user) return <div className="p-6 text-center text-lg">Please log in to view your order history</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600 text-lg">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition border border-gray-100"
            >
              {/* Header: Order ID + Status */}
              <div className="flex flex-wrap justify-between items-center border-b pb-4 mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Order #{order._id.slice(-6).toUpperCase()}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "shipped"
                      ? "bg-blue-100 text-blue-700"
                      : order.status === "paid"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* Order Info */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left: Items */}
                <div>
                  <h3 className="font-medium text-gray-800 mb-2">Items</h3>
                  <ul className="space-y-2">
                    {order.items.map((item) => (
                      <li
                        key={item._id}
                        className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={`http://localhost:5000${item.image}`}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <span className="text-gray-700">
                            {item.name} × {item.quantity}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Order Details */}
                <div>
                  <h3 className="font-medium text-gray-800 mb-2">Order Details</h3>
                  <p className="text-gray-600 mb-1">
                    <span className="font-medium">Date:</span>{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600 mb-4">
                    <span className="font-medium">Total:</span>{" "}
                    <span className="text-green-600 font-semibold">
                      ${order.totalPrice.toFixed(2)}
                    </span>
                  </p>

                  <h3 className="font-medium text-gray-800 mb-2">Shipping Address</h3>
                  <div className="text-gray-600 bg-gray-50 p-3 rounded-lg text-sm">
                    <p>{order.shippingAddress.fullName}</p>
                    <p>{order.shippingAddress.address}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                    </p>
                    <p>{order.shippingAddress.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
