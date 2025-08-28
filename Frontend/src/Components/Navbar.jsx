import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Orders", path: "/OrderHistory" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white-600 rounded-lg flex items-center justify-center">
              <img src="public/NovaMart.png" alt="" />
            </div>
            <span className="text-xl font-bold text-gray-800">NovaMart</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition-colors duration-200 ${
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right side: Auth + Cart */}
          <div className="flex items-center gap-4">
            {/* Search icon for mobile */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              <Search className="w-5 h-5 text-gray-600" />
            </button>

            {!user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
                <Link
                  to="/admin/login"
                  className="px-3 py-2 text-gray-700 hover:text-purple-600 font-medium flex items-center gap-1"
                >
                  <User className="w-4 h-4" />
                  <span>Admin</span>
                </Link>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-700">{user.name}</span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            )}

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-t py-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenu(false)}
                  className={({ isActive }) =>
                    `px-4 py-2 font-medium transition-colors duration-200 ${
                      isActive ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              
              <div className="px-4 pt-4 border-t mt-4">
                {!user ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenu(false)}
                      className="px-4 py-2 text-center bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileMenu(false)}
                      className="px-4 py-2 text-center bg-blue-600 text-white rounded-lg shadow font-medium hover:bg-blue-700"
                    >
                      Sign Up
                    </Link>
                    <Link
                      to="/admin/login"
                      onClick={() => setMobileMenu(false)}
                      className="px-4 py-2 text-center text-gray-700 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-gray-100"
                    >
                      <User className="w-4 h-4" />
                      Admin Login
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenu(false);
                      }}
                      className="w-full px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}