export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About Section */}
        <div>
          <h4 className="text-xl font-bold mb-4">NovaMart</h4>
          <p className="text-gray-400 mb-4">
            Your one-stop shop for quality products with fast delivery and exceptional service.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-500">Facebook</a>
            <a href="#" className="hover:text-yellow-500">Instagram</a>
            <a href="#" className="hover:text-yellow-500">Twitter</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-yellow-500">Home</a></li>
            <li><a href="/products" className="hover:text-yellow-500">Products</a></li>
            <li><a href="/about" className="hover:text-yellow-500">About Us</a></li>
            <li><a href="/contact" className="hover:text-yellow-500">Contact</a></li>
            <li><a href="/faq" className="hover:text-yellow-500">FAQ</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="text-xl font-bold mb-4">Customer Service</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-yellow-500">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-yellow-500">Payment Methods</a></li>
            <li><a href="#" className="hover:text-yellow-500">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-500">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-bold mb-4">Subscribe to Our Newsletter</h4>
          <p className="text-gray-400 mb-4">Get the latest updates and offers.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-md border border-gray-700 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 flex-1"
            />
            <button
              type="submit"
              className="bg-yellow-500 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-600 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-800 py-6 text-gray-400 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} NovaMart. All rights reserved.</p>
      </div>
    </footer>
  );
}
