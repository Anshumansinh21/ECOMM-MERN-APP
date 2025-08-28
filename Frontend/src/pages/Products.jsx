import { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "../Components/ProductList";

const API_URL = "http://localhost:5000/api/products";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setProducts(res.data);
      setFiltered(res.data);
    });
  }, []);

  useEffect(() => {
    let updated = [...products];

    // 🔍 Search
    if (search.trim() !== "") {
      updated = updated.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // ↕️ Sort
    if (sort === "low-high") {
      updated.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      updated.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      updated.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFiltered(updated);
  }, [search, sort, products]);

  return (
    <div>
      {/* Hero / Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Our Collection</h1>
          <p className="text-lg md:text-xl opacity-90">
            Browse through our wide range of quality products and find what suits you best.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {/* Heading + Filter/Sort */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <h2 className="text-2xl font-bold text-gray-800">All Products</h2>

          <div className="flex items-center gap-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border rounded-lg px-3 py-2 text-gray-700"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-3 py-2 text-gray-700"
            />
          </div>
        </div>

        {/* Product Grid */}
        <ProductList products={filtered} />
      </section>
    </div>
  );
}
