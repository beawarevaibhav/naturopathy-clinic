import { CheckCircle, ShieldCheck, Users, Award } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "100% Natural Treatment",
      desc: "No harmful chemicals, only natural healing methods",
      icon: <CheckCircle size={28} />,
    },
    {
      title: "Experienced Doctor",
      desc: "10+ years of experience in naturopathy",
      icon: <Users size={28} />,
    },
    {
      title: "Trusted by Patients",
      desc: "1000+ satisfied patients with proven results",
      icon: <ShieldCheck size={28} />,
    },
    {
      title: "Affordable Care",
      desc: "High quality treatment at reasonable cost",
      icon: <Award size={28} />,
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
            alt="clinic"
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-green-600">
            Why Choose Us
          </h2>

          <p className="mt-4 text-gray-600">
            We provide natural, safe and effective treatments to improve your health.
          </p>

          {/* Points */}
          <div className="mt-6 space-y-4">
            {points.map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                
                <div className="text-green-600 mt-1">
                  <CheckCircle />
                </div>

                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}