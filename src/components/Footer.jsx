import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Clinic Info */}
        <div>
          <h2 className="text-2xl font-bold text-green-500">
            Naturopathy Clinic
          </h2>
          <p className="mt-3 text-gray-400">
            Natural healing with safe and effective treatments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-400">📍 Jamshedpur, Jharkhand</p>
          <p className="text-gray-400">📞 +91 9876543210</p>
          <p className="text-gray-400">✉️ clinic@email.com</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Naturopathy Clinic. All rights reserved.
      </div>
    </footer>
  );
}