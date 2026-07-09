import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,160,23,0.08)_0%,_transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
          Book Today
        </span>
        <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Ready to Give Your Car the{" "}
          <span className="text-gold-gradient">Finish It Deserves?</span>
        </h2>
        <p className="mt-6 text-dark-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Book your detailing appointment today and let DETAILING LAB restore the
          shine, clarity, and protection your car deserves.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#packages"
            className="px-8 py-4 gold-gradient text-[#0a0a0a] font-semibold rounded-lg hover:opacity-90 transition-all duration-300 text-sm uppercase tracking-wider inline-flex items-center gap-2 min-w-[200px] justify-center"
          >
            View Packages
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#booking"
            className="px-8 py-4 border border-gold-500/30 text-gold-300 font-semibold rounded-lg hover:bg-gold-500/10 transition-all duration-300 text-sm uppercase tracking-wider min-w-[200px]"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
