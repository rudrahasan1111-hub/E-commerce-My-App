import Link from "next/link";

export default function BentoGrid() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need in One Place
          </h2>
          <p className="mt-4 text-gray-600">
            A quick overview of the powerful features that help you move faster.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Large Card */}
          <div className="md:col-span-2 md:row-span-2 bg-white rounded-2xl p-8 shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-gray-900">
              Lightning-Fast Performance
            </h3>
            <p className="mt-4 text-gray-600">
              Optimized for speed so your users never have to wait, even at scale.
            </p>
            <Link
              href="/features/performance"
              className="inline-block mt-6 text-red-600 font-semibold"
            >
              Learn more →
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900">
              Secure by Design
            </h3>
            <p className="mt-3 text-gray-600">
              Built-in security features to protect your data from day one.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900">
              Easy Integrations
            </h3>
            <p className="mt-3 text-gray-600">
              Connect with your favorite tools in just a few clicks.
            </p>
          </div>

          {/* Wide Card */}
          <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900">
              Analytics & Insights
            </h3>
            <p className="mt-3 text-gray-600">
              Track performance and user behavior with real-time dashboards.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900">
              Customizable UI
            </h3>
            <p className="mt-3 text-gray-600">
              Adjust layouts, themes, and components to match your brand.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900">
              24/7 Support
            </h3>
            <p className="mt-3 text-gray-600">
              Our team is always ready to help whenever you need assistance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
