
export default function ProductDemo() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          See Our Product in Action
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Watch a short demo video to understand how our product works.
        </p>

        {/* YouTube Video */}
        <div className="mt-10 flex justify-center">
          <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-lg">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/Tt4iGs4GPoU"
              title="Product Demo Video"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}
