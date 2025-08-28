export default function About() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">About NovaMart</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            We’re not just another online store — we’re redefining shopping with innovation,
            convenience, and a customer-first approach.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Story</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          NovaMart was born with a simple idea: to make online shopping more intuitive,
          enjoyable, and trustworthy. We realized that many platforms lacked the personal
          touch, so we set out to create a platform where shopping feels effortless
          and exciting.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Since our launch, we’ve grown into a community of passionate shoppers and
          forward-thinking creators. Every product you find here has been curated
          with care, ensuring that you always get the best value without compromise.
        </p>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to revolutionize e-commerce by making it simpler, more
              accessible, and deeply customer-focused. We strive to connect people
              with products they’ll love while supporting sustainable and ethical
              business practices.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Values</h2>
            <ul className="space-y-3 text-gray-700">
              <li>✅ Customer First – Your satisfaction is our top priority.</li>
              <li>✅ Transparency – Honest pricing and trustworthy policies.</li>
              <li>✅ Innovation – Constantly improving and adapting.</li>
              <li>✅ Sustainability – Supporting eco-friendly practices.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Why Choose NovaMart?</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Curated Products</h3>
            <p className="text-gray-600">Every product is handpicked for quality and value.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Seamless Experience</h3>
            <p className="text-gray-600">From browsing to checkout, everything is effortless.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Trusted Support</h3>
            <p className="text-gray-600">Our team is here to help you at every step.</p>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Meet Our Team</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-12">
            Behind ShopApp is a group of passionate individuals dedicated to creating
            the best shopping platform possible. We blend technology, creativity, and
            customer service to bring you an experience you’ll love.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
              <div className="w-24 h-24 mx-auto rounded-full bg-gray-300 mb-4"></div>
              <h3 className="font-semibold text-lg">Alex Johnson</h3>
              <p className="text-gray-500 text-sm">Founder & CEO</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
              <div className="w-24 h-24 mx-auto rounded-full bg-gray-300 mb-4"></div>
              <h3 className="font-semibold text-lg">Maria Smith</h3>
              <p className="text-gray-500 text-sm">Head of Design</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
              <div className="w-24 h-24 mx-auto rounded-full bg-gray-300 mb-4"></div>
              <h3 className="font-semibold text-lg">David Lee</h3>
              <p className="text-gray-500 text-sm">Tech Lead</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join Us on Our Journey</h2>
          <p className="mb-6 text-lg">
            Whether you’re a customer, partner, or innovator — ShopApp is here for you.  
            Let’s build the future of shopping together.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition">
            Start Shopping
          </button>
        </div>
      </section>
    </div>
  );
}
