// src/Pages/Cart.jsx
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react"; // for icons

export default function Cart() {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();

  if (cart.length === 0)
    return (
      <div className="max-w-4xl mx-auto p-10 text-center">
        <p className="text-lg text-gray-600">Your cart is empty 🛒</p>
        <Link
          to="/products"
          className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Shop Now
        </Link>
      </div>
    );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-10">
      {/* Cart Items */}
      <div className="md:col-span-2 space-y-6">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        {cart.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            {/* Product Info */}
            <div className="flex items-center gap-4">
              <img
                src={`http://localhost:5000${item.image}`}
                alt={item.name}
                className="h-20 w-20 object-cover rounded-lg"
              />
              <div>
                <p className="font-semibold text-gray-900">{item.name}</p>
                <p className="text-gray-500">${item.price.toFixed(2)}</p>
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  updateQuantity(item._id, Math.max(item.quantity - 1, 1))
                }
                className="p-2 rounded-lg border hover:bg-gray-100"
              >
                <Minus size={16} />
              </button>
              <span className="px-3 font-medium">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="p-2 rounded-lg border hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Subtotal + Remove */}
            <div className="flex flex-col items-end">
              <p className="font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item._id)}
                className="mt-2 flex items-center gap-1 text-red-500 hover:text-red-600 text-sm"
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Section */}
      <div className="bg-white shadow-md rounded-xl p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        <div className="flex justify-between mb-2 text-gray-700">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-4 text-gray-700">
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <div className="flex justify-between text-lg font-bold border-t pt-4">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={clearCart}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-3 rounded-lg transition"
          >
            Clear Cart
          </button>
          <Link
            to="/checkout"
            className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition text-center font-medium"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
