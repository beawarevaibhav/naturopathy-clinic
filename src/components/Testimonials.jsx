import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Amazing treatment! My health improved naturally without medicines.",
    },
    {
      name: "Priya Verma",
      text: "Very professional doctor and great results. Highly recommended!",
    },
    {
      name: "Amit Kumar",
      text: "Best naturopathy clinic. I feel much better after therapy.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-green-600">
          What Our Patients Say
        </h2>

        <p className="mt-4 text-gray-600">
          Real experiences from our happy patients
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              {/* Stars */}
              <div className="flex justify-center text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 italic">
                "{review.text}"
              </p>

              {/* Name */}
              <h3 className="mt-4 font-semibold text-green-600">
                {review.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}