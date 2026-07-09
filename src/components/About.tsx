import { Quote } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <div className="mb-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            About the Studio
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              About DETAILING<span className="text-gold-400"> LAB</span>
            </h2>
            <p className="mt-6 text-dark-300 leading-relaxed text-lg">
              DETAILING LAB is committed to delivering top-quality auto
              detailing that discerning car owners can trust. We use premium
              products and expert techniques to restore, protect, and enhance
              every vehicle we work on.
            </p>
            <p className="mt-4 text-dark-400 leading-relaxed">
              Our focus is quality over quantity. Every service is handled with
              care, precision, and attention to detail so your car gets the best
              possible result. From everyday sedans to exotic supercars, we treat
              every vehicle like our own.
            </p>

            {/* Founder */}
            <div className="mt-10 flex items-start gap-4 p-6 rounded-xl glass-card">
              <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                <span className="text-lg font-bold text-[#0a0a0a]">A</span>
              </div>
              <div>
                <p className="text-sm text-dark-400">Under the leadership of</p>
                <p className="text-lg font-semibold text-white mt-1">
                  Alex Morgan
                </p>
                <p className="text-xs text-gold-400 uppercase tracking-wider">
                  Founder & CEO
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-8 relative pl-6 border-l-2 border-gold-500/30">
              <Quote className="absolute -left-3 -top-1 w-6 h-6 text-gold-500/40" />
              <blockquote className="text-dark-300 italic text-lg leading-relaxed">
                &ldquo;Professional car detailing focused on restoration,
                protection, and long-lasting results.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-dark-800/50">
              <img
                src="https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
                alt="DETAILING LAB detailing studio interior with LED inspection lights"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-dark-200">
                    Studio equipped with LED inspection lighting
                  </span>
                </div>
              </div>
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-3 -right-3 w-24 h-24 border-t-2 border-r-2 border-gold-500/20 rounded-tr-2xl pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 w-24 h-24 border-b-2 border-l-2 border-gold-500/20 rounded-bl-2xl pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
