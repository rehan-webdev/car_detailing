import {
  Gem,
  Target,
  Timer,
  Paintbrush,
  Building2,
  LayoutGrid,
  MessageCircle,
  Eye,
} from "lucide-react";

const reasons = [
  {
    icon: Gem,
    text: "Premium products and expert techniques",
  },
  {
    icon: Target,
    text: "Quality over quantity approach",
  },
  {
    icon: Timer,
    text: "Professional detailing focused on long-lasting results",
  },
  {
    icon: Paintbrush,
    text: "Paint restoration and protection expertise",
  },
  {
    icon: Building2,
    text: "Clean studio environment",
  },
  {
    icon: LayoutGrid,
    text: "Clear package options",
  },
  {
    icon: MessageCircle,
    text: "Direct online booking",
  },
  {
    icon: Eye,
    text: "Founder-led attention to detail",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Why Choose DETAILING LAB?
          </h2>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="group flex items-start gap-4 p-5 rounded-xl glass-card hover:border-gold-500/30 transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors duration-300">
                <reason.icon className="w-5 h-5 text-gold-400" />
              </div>
              <p className="text-sm text-dark-200 leading-relaxed font-medium pt-2">
                {reason.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
