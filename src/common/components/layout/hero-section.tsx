"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen rounded-b-3xl overflow-hidden">
      {/* Background Image */}
      <Image
        src="/heroimage.png"
        alt="Hero background"
        fill
        className="object-cover object-center z-0"
        priority
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Content Container */}
      <div className="relative z-20 h-full flex flex-col justify-center items-start px-8 md:px-16 lg:px-20 pt-20">
        {/* Main Text Content */}
        <div className="max-w-md md:max-w-lg space-y-6">
          {/* Main Headline */}
          <div className="uppercase">
            <p className="text-white text-sm md:text-base font-semibold tracking-wide uppercase">
              Welcome to Standard Interior
            </p>
            <h1 className="text-4xl font-oswald md:text-5xl lg:text-6xl font-bold text-white leading-tight text-pretty">
              Quality Craftsmanship
            </h1>
            <p className="text-2xl font-oswald md:text-3xl text-center font-semibold text-white mt-2">
              For Your Dream Spaces
            </p>
          </div>

          {/* Description */}
          <p className="text-white text-sm md:text-base leading-relaxed opacity-90">
            Professional interior and exterior design management that exceeds
            expectations. From concept to completion, we deliver excellence.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <Link href="#services">
              <button className="cursor-pointer uppercase bg-secondary-1 text-white px-4 py-3 rounded-full font-bold flex items-center gap-2 transition transform hover:scale-105">
                Our Services
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
