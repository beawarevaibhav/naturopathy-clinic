import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-green-600 text-white py-16 text-center">
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl md:text-4xl font-bold">
          Start Your Natural Healing Journey Today 🌿
        </h2>

        <p className="mt-4 text-lg">
          Book your appointment now and take the first step towards a healthier life
        </p>

        <div className="mt-6">
          <Link
            href="/appointment"
            className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Book Appointment
          </Link>
        </div>

      </div>
    </section>
  );
}