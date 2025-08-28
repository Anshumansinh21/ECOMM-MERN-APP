// src/Components/ProductCard.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      {/* Image container with subtle hover effect */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
        )}
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white text-xs font-medium text-gray-700 rounded-md shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product details */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
          </div>
          
          <Link
            to={`/products/${product._id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}