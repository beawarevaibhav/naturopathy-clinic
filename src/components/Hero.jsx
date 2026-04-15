export default function Hero() {
  return (
    <section
      className="h-[90vh] flex items-center justify-center text-center text-white relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506126613408-eca07ce68773')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 px-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Heal Naturally, Live Healthy 🌿
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-200">
          100% Natural Naturopathy Treatment Without Side Effects
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700">
            Book Appointment
          </button>

          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}