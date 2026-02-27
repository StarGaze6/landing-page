"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#whoweare" },
  { label: "Specialization", href: "#specialization" },
  { label: "Projects", href: "#projects" },
  { label: "Team Members", href: "#team" },
];

export default function Navbar() {
  return (
    <nav className="top-0 left-0 right-0 fixed z-9999 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-full flex items-center justify-between px-6 md:px-8 py-2">
          {/* Logo */}
          <div className="font-bold text-lg md:text-xl tracking-wider">
            <span className="text-secondary-1">SIPL</span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-gray-700 hover:text-secondary-1 font-medium transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary-1 transition-all duration-300 ease-out group-hover:w-full rounded-full" />
              </Link>
            ))}
          </div>

          {/* Contact Button */}
          <Link
            href="#contact"
            className="bg-white border-2 border-gray-800 text-gray-800 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary hover:text-white transition duration-300"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
