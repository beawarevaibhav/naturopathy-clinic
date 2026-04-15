  import { HeartPulse, Leaf, Activity, Sparkles } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Diet Therapy",
      desc: "Personalized natural diet plans for better health",
      icon: <Leaf size={40} />,
    },
    {
      title: "Yoga Therapy",
      desc: "Improve body & mind with guided yoga sessions",
      icon: <Activity size={40} />,
    },
    {
      title: "Detox Treatment",
      desc: "Remove toxins naturally and boost immunity",
      icon: <Sparkles size={40} />,
    },
    {
      title: "Acupressure",
      desc: "Pressure-based therapy for pain relief",
      icon: <HeartPulse size={40} />,
    },
  ];

  return (
    <section className="py-16 text-black">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-green-600">
          Our Services
        </h2>

        <p className="mt-4 text-gray-600">
          Natural healing solutions for a healthier life
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-8 mt-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="text-green-600 mb-4 flex justify-center">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold">{service.title}</h3>

              <p className="text-gray-600 mt-2">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}