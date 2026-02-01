export default function Features() {
  const features = [
    {
      title: "Fast Performance",
      description:
        "Pages load instantly so users don’t wait, reducing bounce rates and increasing engagement.",
      icon: "⚡",
    },
    {
      title: "Fully Responsive",
      description:
        "Looks great on mobile, tablet, and desktop—so you never lose users on any device.",
      icon: "📱",
    },
    {
      title: "Easy Customization",
      description:
        "Update layouts, colors, and content quickly without touching complex code.",
      icon: "🎨",
    },
    {
      title: "Secure by Default",
      description:
        "Built with modern security practices to protect user data and prevent attacks.",
      icon: "🔒",
    },
    {
      title: "SEO Optimized",
      description:
        "Improves search engine visibility so more users can discover your product.",
      icon: "🚀",
    },
    {
      title: "Scalable Growth",
      description:
        "Grows with your business without slowing down or needing major rewrites.",
      icon: "📈",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Features That Solve Real Problems
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to build, launch, and grow—without complexity.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border rounded-xl hover:shadow-lg transition"
            >
              <div className="text-4xl">{feature.icon}</div>

              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
