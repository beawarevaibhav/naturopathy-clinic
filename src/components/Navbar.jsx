"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600">
          Naturopathy Clinic
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center text-black">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li>
            <Link
              href="/appointment"
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Book Appointment
            </Link>
          </li>
        </ul>

        {/* Mobile Icon */}
        <div className="md:hidden text-black">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pb-4 text-black">
          <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link href="/about" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link href="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
          <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li>
            <Link
              href="/appointment"
              onClick={() => setIsOpen(false)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-center"
            >
              Book Appointment
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}