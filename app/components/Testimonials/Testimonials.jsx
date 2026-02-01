export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Founder, StartupX",
      quote:
        "This product helped us launch faster than ever. Our user engagement increased by 40% within the first month.",
      image: "/user-1.jpg",
    },
    {
      name: "David Lee",
      role: "Product Manager, TechFlow",
      quote:
        "The simplicity and performance are unmatched. It solved problems we struggled with for months.",
      image: "/user-2.jpg",
    },
    {
      name: "Ayesha Khan",
      role: "Marketing Lead, GrowPlus",
      quote:
        "We saw immediate results. Conversions went up and our team productivity improved dramatically.",
      image: "/user-3.jpg",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Trusted by Real Customers
          </h2>
          <p className="mt-4 text-gray-600">
            Here’s what people are saying after using our product.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              {/* Quote */}
              <p className="text-gray-700 italic">
                “{item.quote}”
              </p>

              {/* User */}
              <div className="mt-6 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
