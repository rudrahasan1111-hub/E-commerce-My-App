import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-red from-red-100 to-red-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Build Modern Websites <br />
            With Next.js & Tailwind
          </h1>

          <p className="mt-6 text-lg text-red-100">
            Create fast, responsive, and beautiful web applications using
            Next.js and Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <Link
              href="/"
              className="bg-white text-red-600 px-6 py-3 rounded-md font-semibold hover:bg-red-100 transition"
            >
              Get Started
            </Link>

            <Link
              href="/about"
              className="border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-red-600 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right image */}
        <div className="flex justify-center">
          <img
            src="/hero-image.png"
            alt="Hero"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}
