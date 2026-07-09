import {
  Paintbrush,
  Car,
  Sparkles,
  Shield,
  Cog,
  CircleDot,
  Droplets,
  Film,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Exterior Detailing",
    description:
      "Deep exterior cleaning, paint-safe washing, decontamination, and finishing for a cleaner, glossier look.",
  },
  {
    icon: Sparkles,
    title: "Interior Detailing",
    description:
      "Interior vacuuming, cleaning, dressing, and refreshing to make the cabin feel clean and comfortable.",
  },
  {
    icon: Paintbrush,
    title: "Paint Correction",
    description:
      "Reduce swirl marks, light scratches, oxidation, and dullness while restoring paint clarity and depth.",
  },
  {
    icon: Shield,
    title: "Ceramic Coating",
    description:
      "Long-lasting ceramic protection to enhance gloss, repel dirt, and protect the finish for months.",
  },
  {
    icon: Cog,
    title: "Engine Bay Cleaning",
    description:
      "Careful engine degreasing, steam cleaning, and dressing for a cleaner and fresher engine bay.",
  },
  {
    icon: CircleDot,
    title: "Wheels, Rims & Tyres",
    description:
      "Detailed wheel, rim, and tyre cleaning with dressing for a complete finished look.",
  },
  {
    icon: Droplets,
    title: "Clay Decontamination",
    description:
      "Paint surface decontamination to remove bonded dirt and prepare the car for polishing or coating.",
  },
  {
    icon: Film,
    title: "PPF",
    description:
      "Paint Protection Film service for ultimate protection against chips, scratches, and road damage.",
    comingSoon: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 section-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Studio Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Premium Detailing Services
          </h2>
          <p className="mt-4 text-dark-400 max-w-2xl mx-auto text-lg">
            From car wash and detailing to advanced paint correction and ceramic
            protection, DETAILING LAB offers complete care for your vehicle.
          </p>
        </div>

        {/* Service Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-6 rounded-2xl glass-card hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1"
            >
              {service.comingSoon && (
                <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20 font-medium">
                  Coming Soon
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-gold-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-dark-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
