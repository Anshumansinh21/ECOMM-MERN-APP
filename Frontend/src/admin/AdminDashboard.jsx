import { Link } from "react-router-dom";
import { Package, ClipboardList, Settings } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-6">
      <div className="w-full max-w-5xl bg-gray-900 text-white rounded-2xl shadow-2xl p-10 border border-gray-700">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-green-400 text-transparent bg-clip-text">
            Admin Dashboard
          </h1>
          <p className="text-gray-400 mt-2 text-sm">Manage everything in one place</p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Manage Products */}
          <Link
            to="/admin/products"
            className="group bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-600 mb-4 group-hover:scale-110 transition">
              <Package size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Manage Products</h2>
            <p className="text-gray-400 text-sm">Add, edit, or remove products</p>
          </Link>

          {/* Manage Orders */}
          <Link
            to="/admin/AdminOrder"
            className="group bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-600 mb-4 group-hover:scale-110 transition">
              <ClipboardList size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Manage Orders</h2>
            <p className="text-gray-400 text-sm">View and update customer orders</p>
          </Link>

          {/* Future Tools */}
          <div className="group bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg opacity-70 cursor-not-allowed">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-600 mb-4">
              <Settings size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
            <p className="text-gray-400 text-sm">More admin tools will be added</p>
          </div>
        </div>
      </div>
    </div>
  );
}
