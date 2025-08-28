import Hero from "../Components/Hero";
import ProductList from "../Components/ProductList";
import useProducts from "../hooks/useProducts";

export default function Home() {
  const { products, loading } = useProducts();

  const brands = [
    { name: "Nike", logo: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png" },
    { name: "Adidas", logo: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png" },
    { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg/800px-Apple_logo_black.svg.png" },
    { name: "Samsung", logo: "https://logos-world.net/wp-content/uploads/2020/04/Samsung-Logo.png" },
    { name: "Sony", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg" },
    { name: "Puma", logo: "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png" },
  ];

  const reviews = [
    { name: "John Doe", comment: "Amazing products and fast delivery! The quality exceeded my expectations." },
    { name: "Jane Smith", comment: "High quality and great customer service. Will definitely shop again!" },
    { name: "Mike Johnson", comment: "I always shop here. Highly recommended! Best prices online." },
  ];

  const features = [
    { icon: "🚚", title: "Free Shipping", description: "On orders over $50" },
    { icon: "↩️", title: "Easy Returns", description: "30-day return policy" },
    { icon: "🔒", title: "Secure Payment", description: "Safe transactions" },
    { icon: "⏰", title: "24/7 Support", description: "Dedicated support" },
  ];

  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Featured Products</h3>
        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : (
          <ProductList products={products.slice(0, 6)} />
        )}
      </section>

      {/* Promotional Banner */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-10 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-md">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Summer Sale</h2>
            <p className="text-lg mb-6">Up to 50% off on selected items. Limited time offer!</p>
            <button className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
              Shop Now
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white bg-opacity-20"></div>
          <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white bg-opacity-20"></div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Brands We Carry</h3>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {brands.map((brand) => (
              <div key={brand.name} className="group relative">
                <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-24 w-40 flex items-center justify-center">
                  <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    className="max-h-12 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">What Our Customers Say</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-5 w-5" 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic">"{review.comment}"</p>
              <p className="font-bold text-gray-800">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Promotional Banner */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/4482900/pexels-photo-4482900.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Exclusive Deals"
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-6 text-center">
            <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">Exclusive Deals Just for You!</h2>
            <p className="text-white text-xl mb-6 max-w-2xl">Don't miss out on our limited-time offers and discounts</p>
            <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
