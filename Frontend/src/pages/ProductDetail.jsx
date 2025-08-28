// src/Pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import ProductList from "../Components/ProductList";
import useProducts from "../hooks/useProducts";

const API_URL = "http://localhost:5000/api/products";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("description");
  const [addedMessage, setAddedMessage] = useState(false);
  const { addToCart } = useCart();
  const { products } = useProducts();

  useEffect(() => {
    axios.get(`${API_URL}/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  // Related products from same category
  const related = products.filter(
    (p) => p.category === product.category && p._id !== product._id
  );

  const handleAddToCart = () => {
    addToCart(product);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2000); // Hide after 2s
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Product Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={`http://localhost:5000${product.image}`}
            alt={product.name}
            className="h-[400px] w-full md:w-[400px] object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold text-blue-600 mb-2">
            ${product.price}
          </p>
          <p className="text-sm text-gray-500 mb-6">{product.category}</p>

          <button
            onClick={handleAddToCart}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            Add to Cart
          </button>

          {/* Success message */}
          {addedMessage && (
            <div className="mt-4 text-green-600 font-medium animate-fadeIn">
              ✅ Added to cart!
            </div>
          )}
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-12">
        <div className="flex gap-6 border-b mb-6">
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-2 font-medium ${
              activeTab === "description"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 font-medium ${
              activeTab === "reviews"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Reviews
          </button>
        </div>

        {activeTab === "description" && (
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <p className="font-semibold">Jane Doe</p>
              <p className="text-yellow-500">⭐⭐⭐⭐⭐</p>
              <p className="text-gray-600">
                Absolutely loved this product! Worth every penny.
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <p className="font-semibold">Mark Smith</p>
              <p className="text-yellow-500">⭐⭐⭐⭐</p>
              <p className="text-gray-600">
                Great quality and fast shipping. Would recommend!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <ProductList products={related.slice(0, 3)} />
        </div>
      )}
    </div>
  );
}
