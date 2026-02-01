import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-r from-red-600 to-red-700 py-20 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold">
          Ready to Get Started?
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-lg md:text-xl text-red-100 max-w-3xl mx-auto">
          Join thousands of users who are already building faster, smarter,
          and more scalable products with our solution.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-100 transition"
          >
            Get Started Free
          </Link>

          <Link
            href="/contact"
            className="border border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-600 transition"
          >
            Talk to Sales
          </Link>
        </div>

        {/* Trust note */}
        <p className="mt-6 text-sm text-red-200">
          No credit card required • Cancel anytime
        </p>

      </div>
    </section>
  );
}
