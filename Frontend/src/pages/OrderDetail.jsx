import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/${id}`).then((res) => setOrder(res.data));
  }, [id]);

  if (!order) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Order Confirmation</h1>
      <p className="mb-4">Order ID: {order._id}</p>
      <h2 className="text-xl font-semibold mb-2">Items</h2>
      <ul>
        {order.items.map((item) => (
          <li key={item._id} className="flex justify-between">
            <span>{item.name} x {item.quantity}</span>
            <span>${item.price * item.quantity}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-bold">Total: ${order.totalPrice}</p>
    </div>
  );
}
