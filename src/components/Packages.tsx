"use client";

import { Check, Star, Rocket } from "lucide-react";

const packages = [
  {
    name: "Gloss Care",
    price: "$149",
    description:
      "Interior cleaning and dressing with exterior care, finished with quality wax for enhanced shine and smooth protection.",
    features: [
      "PH-neutral shampoo care",
      "Interior vacuum cleaning and dressing",
      "Rims, tyres, and wheels cleaning & dressing",
      "Quality wax finish for added shine",
    ],
    highlight: false,
  },
  {
    name: "Signature Shine",
    price: "$349",
    description:
      "Complete interior and exterior care with detailed dressing and polish for a rich, refreshed finish.",
    features: [
      "PH-neutral shampoo care",
      "Engine degreasing and steam clean",
      "Engine dressing",
      "Interior dressing and cleaning",
      "Wheels, rims, and tyres decontamination",
      "Tyre dressing",
      "Premium glaze polish for deep gloss",
    ],
    highlight: false,
  },
  {
    name: "Paint Revival",
    price: "$599",
    description:
      "Professional paint correction to restore paint clarity and reduce visible defects.",
    features: [
      "Deep decontamination of paint surface",
      "Removal of swirl marks, light scratches, and oxidation",
      "Multistage machine polishing",
      "Paint clarity and gloss restoration",
      "Enhancement of colour depth and reflection",
      "Wax finish for added shine",
    ],
    highlight: false,
  },
  {
    name: "Ceramic Shield 6",
    price: "$799",
    description:
      "Complete detailing with advanced ceramic protection for up to 6 months.",
    features: [
      "PH-neutral shampoo care",
      "Engine degreasing and steam clean",
      "Engine dressing",
      "Complete interior cleaning and dressing",
      "Clay decontamination",
      "Swirl marks removal",
      "Complete paint correction",
      "Body decontamination",
      "Wheels, rims, and tyre cleaning and dressing",
      "Ceramic care for 6 months protection",
    ],
    highlight: false,
  },
  {
    name: "Ceramic Shield 12",
    price: "$1,199",
    description:
      "Premium detailing with high-performance ceramic coating for 1 year protection.",
    features: [
      "PH-neutral shampoo care",
      "Engine degreasing and dressing",
      "Complete interior cleaning and dressing",
      "Clay decontamination",
      "Complete paint correction",
      "Body decontamination",
      "Wheels, rims, and tyre cleaning and dressing",
      "Ceramic care for 12 months protection",
    ],
    highlight: true,
    badge: "Most Premium / Recommended",
  },
  {
    name: "PPF",
    price: "Coming Soon",
    description: "The ultimate paint protection solution, launching soon.",
    features: [
      "Premium paint protection film",
      "Designed to protect against stone chips and scratches",
      "Ideal for long-term paint safety",
      "Coming soon at DETAILING LAB",
    ],
    highlight: false,
    comingSoon: true,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="relative py-24 lg:py-32 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Exact Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Detailing Packages
          </h2>
          <p className="mt-4 text-dark-400 max-w-2xl mx-auto text-lg">
            Choose the package that fits your car&apos;s condition and the level of
            protection you want.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative group rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 ${
                pkg.highlight
                  ? "border-2 border-gold-500/40 bg-gradient-to-b from-gold-500/10 to-[#1a1a1a]/70 shadow-xl shadow-gold-500/5"
                  : "glass-card hover:border-gold-500/30"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full gold-gradient text-[10px] uppercase tracking-wider font-bold text-[#0a0a0a]">
                    <Star className="w-3 h-3" />
                    {pkg.badge}
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-white">{pkg.name}</h3>

              <div className="mt-4 mb-4">
                {pkg.comingSoon ? (
                  <div className="flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-gold-400" />
                    <span className="text-lg font-semibold text-gold-400">
                      Launching Soon
                    </span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-gold-gradient">
                    {pkg.price}
                  </span>
                )}
              </div>

              <p className="text-sm text-dark-400 leading-relaxed mb-6">
                {pkg.description}
              </p>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-dark-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`block text-center py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  pkg.highlight
                    ? "gold-gradient text-[#0a0a0a] hover:opacity-90"
                    : pkg.comingSoon
                    ? "border border-dark-700 text-dark-500 cursor-not-allowed"
                    : "border border-gold-500/30 text-gold-300 hover:bg-gold-500/10"
                }`}
              >
                {pkg.comingSoon ? "Notify Me" : "Book This Package"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
