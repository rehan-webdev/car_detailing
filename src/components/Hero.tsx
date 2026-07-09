"use client";

import { ChevronDown, Shield, Clock, Award } from "lucide-react";

const marqueeItems = [
  "Paint Correction",
  "Ceramic Coating",
  "Interior Detailing",
  "Exterior Detailing",
  "Premium Studio Finish",
  "Engine Bay Cleaning",
  "PPF Protection",
  "Clay Decontamination",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center hero-gradient overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-400/3 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/20 bg-gold-500/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-xs sm:text-sm text-gold-300 uppercase tracking-[0.15em] font-medium">
            Premium Detailing Studio
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white max-w-5xl mx-auto">
          Luxury Care for{" "}
          <span className="text-gold-gradient">Your Car</span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
          Expert restoration, paint correction, ceramic coating, and
          showroom-level shine — all in one premium detailing studio.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#packages"
            className="px-8 py-4 gold-gradient text-[#0a0a0a] font-semibold rounded-lg hover:opacity-90 transition-all duration-300 text-sm uppercase tracking-wider min-w-[200px]"
          >
            View Packages
          </a>
          <a
            href="#booking"
            className="px-8 py-4 border border-gold-500/30 text-gold-300 font-semibold rounded-lg hover:bg-gold-500/10 transition-all duration-300 text-sm uppercase tracking-wider min-w-[200px]"
          >
            Book Appointment
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Shield className="w-5 h-5 text-gold-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white">6</p>
            <p className="text-xs text-dark-400 uppercase tracking-wider mt-1">
              Service Packages
            </p>
          </div>
          <div className="text-center border-x border-dark-800">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-5 h-5 text-gold-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white">12 mo</p>
            <p className="text-xs text-dark-400 uppercase tracking-wider mt-1">
              Ceramic Protection
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Award className="w-5 h-5 text-gold-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white">100%</p>
            <p className="text-xs text-dark-400 uppercase tracking-wider mt-1">
              Premium Products
            </p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-auto border-t border-b border-dark-800/50 bg-[#0a0a0a]/50 backdrop-blur-sm overflow-hidden py-4">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex-shrink-0 px-8 text-sm uppercase tracking-[0.2em] text-dark-500 font-medium flex items-center gap-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500/40" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-dark-500">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-dark-500 animate-bounce" />
      </div>
    </section>
  );
}
