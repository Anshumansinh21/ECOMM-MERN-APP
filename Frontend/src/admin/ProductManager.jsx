import { useState, useEffect } from "react";
import axios from "axios";

// ✅ Use env variable so it works in dev & prod
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
const API_URL = `${API_BASE}/api/products`;

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input (except file)
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle file upload
  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  // Submit (add or update product)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      // ✅ Append only non-null values
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== "") {
          if (key === "price" || key === "stock") {
            formData.append(key, Number(value)); // ✅ ensure numbers
          } else {
            formData.append(key, value);
          }
        }
      });

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      // Reset form
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: null,
      });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      image: null, // must re-upload if changing
    });
    setEditingId(product._id);
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">📦 Product Manager</h1>

      {/* Product Form */}
      <form
        className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg shadow mb-6"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="p-2 border rounded col-span-2"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded col-span-2"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleFileChange}
          className="p-2 border rounded col-span-2"
        />

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Product List */}
      <div className="grid grid-cols-3 gap-4">
        {products.length === 0 ? (
          <p className="col-span-3 text-center text-gray-500">
            No products found
          </p>
        ) : (
          products.map((product) => (
            <div
              key={product._id}
              className="p-4 border rounded shadow flex flex-col items-center"
            >
              {product.image && (
                <img
                  src={`${API_BASE}${product.image}`}
                  alt={product.name}
                  className="h-32 w-32 object-cover mb-2 rounded"
                />
              )}
              <h2 className="font-bold">{product.name}</h2>
              <p className="text-gray-600">${product.price}</p>
              <p className="text-sm text-gray-500">{product.category}</p>
              <div className="mt-2 space-x-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
