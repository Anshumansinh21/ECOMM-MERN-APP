// src/Pages/OrderSuccess.jsx
import { Link, useParams } from "react-router-dom";

export default function OrderSuccess() {
  const { id } = useParams();

  return (
    <div className="max-w-2xl mx-auto text-center p-10">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        ✅ Order Placed Successfully!
      </h1>
      <p className="text-lg mb-6">
        Thank you for shopping with us. <br />
        Your order ID is: <span className="font-mono">{id}</span>
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
