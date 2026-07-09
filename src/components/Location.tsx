import { MapPin, Clock, Wrench } from "lucide-react";

export default function Location() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 section-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Local Detailing Studio
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Visit Our Studio
          </h2>
          <p className="mt-4 text-dark-400 max-w-3xl mx-auto text-lg leading-relaxed">
            DETAILING LAB provides premium car detailing with services designed to
            restore shine, improve paint clarity, protect the exterior, and
            refresh the interior of your vehicle. Whether you need ceramic
            coating, paint correction, interior detailing, or a complete
            package, our studio delivers a clean, glossy, and long-lasting
            finish.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 text-center hover:border-gold-500/30 transition-all duration-500">
            <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-5">
              <MapPin className="w-7 h-7 text-gold-400" />
            </div>
            <h3 className="text-sm uppercase tracking-wider text-dark-400 font-medium mb-3">
              Location
            </h3>
            <p className="text-dark-200 font-medium leading-relaxed">
              123 Premium Lane, Luxury District
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center hover:border-gold-500/30 transition-all duration-500">
            <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-5">
              <Clock className="w-7 h-7 text-gold-400" />
            </div>
            <h3 className="text-sm uppercase tracking-wider text-dark-400 font-medium mb-3">
              Hours
            </h3>
            <p className="text-dark-200 font-medium leading-relaxed">
              Open Daily: 9:00 AM – 7:00 PM
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center hover:border-gold-500/30 transition-all duration-500">
            <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mx-auto mb-5">
              <Wrench className="w-7 h-7 text-gold-400" />
            </div>
            <h3 className="text-sm uppercase tracking-wider text-dark-400 font-medium mb-3">
              Services
            </h3>
            <p className="text-dark-200 font-medium leading-relaxed">
              Premium detailing, ceramic coating, paint correction & more
            </p>
          </div>
        </div>

        {/* Google Review CTA */}
        <div className="mt-16 glass-card rounded-2xl p-8 max-w-2xl mx-auto text-center">
          <h3 className="text-xl font-bold text-white mb-3">
            Loved Your Result?
          </h3>
          <p className="text-dark-400 mb-6">
            Share your experience with DETAILING LAB and help others find premium car
            detailing.
          </p>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className="w-6 h-6 text-gold-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <a
            href="#"
            className="inline-flex px-6 py-3 border border-gold-500/30 text-gold-300 font-semibold rounded-lg hover:bg-gold-500/10 transition-all duration-300 text-sm uppercase tracking-wider"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
}
