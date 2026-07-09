"use client";

import { useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const packageOptions = [
  "Gloss Care - $149",
  "Signature Shine - $349",
  "Paint Revival - $599",
  "Ceramic Shield 6 - $799",
  "Ceramic Shield 12 - $1,199",
  "Not Sure / Need Recommendation",
];

// export default function BookingForm() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     carModel: "",
//     selectedPackage: "",
//     date: "",
//     message: "",
//   });
  //   const [submitting, setSubmitting] = useState(false);
  //   const [submitted, setSubmitted] = useState(false);
  //   const [error, setError] = useState("");
  
  //   const handleSubmit = async (e: React.FormEvent) => {
  //     e.preventDefault();
  //     setSubmitting(true);
  //     setError("");
  
  //     try {
  //       const res = await fetch("/api/bookings", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(form),
  //       });

  //     if (!res.ok) throw new Error("Failed to submit booking");

  //     setSubmitted(true);
  //     setForm({
  //       name: "",
  //       email: "",
  //       phone: "",
  //       carModel: "",
  //       selectedPackage: "",
  //       date: "",
  //       message: "",
  //     });
  //   } catch {
  //     setError("Something went wrong. Please try again.");
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };

  // if (submitted) {
  //   return (
  //     <section id="booking" className="relative py-24 lg:py-32 section-darker">
  //       <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
  //         <div className="glass-card rounded-2xl p-12">
  //           <CheckCircle className="w-16 h-16 text-gold-400 mx-auto mb-6" />
  //           <h3 className="text-2xl font-bold text-white mb-3">
  //             Booking Request Sent!
  //           </h3>
  //           <p className="text-dark-400 mb-8">
  //             Thank you for your booking request. Our team will confirm your
  //             appointment shortly.
  //           </p>
  //           <button
  //             onClick={() => setSubmitted(false)}
  //             className="px-8 py-3 gold-gradient text-[#0a0a0a] font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm uppercase tracking-wider"
  //           >
  //             Book Another Slot
  //           </button>
  //         </div>
  //       </div>
  //     </section>
  //   );
  // }

  return (
    <section id="booking" className="relative py-24 lg:py-32 section-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
              Book Your Appointment
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Reserve Your Slot
            </h2>
            <p className="mt-6 text-dark-300 leading-relaxed text-lg">
              Fill the form and send your booking request. Our team will confirm
              availability and get back to you promptly.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">📍</span>
                </div>
                <div>
                  <p className="text-sm text-dark-400">Location</p>
                  <p className="text-dark-200 font-medium">
                    123 Premium Lane, Luxury District
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">🕐</span>
                </div>
                <div>
                  <p className="text-sm text-dark-400">Working Hours</p>
                  <p className="text-dark-200 font-medium">
                    Open Daily: 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl glass-card">
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">📞</span>
                </div>
                <div>
                  <p className="text-sm text-dark-400">Phone</p>
                  <p className="text-dark-200 font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white placeholder-dark-600 focus:outline-none focus:border-gold-500/50 transition-colors text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white placeholder-dark-600 focus:outline-none focus:border-gold-500/50 transition-colors text-sm"
                    placeholder="john@email.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white placeholder-dark-600 focus:outline-none focus:border-gold-500/50 transition-colors text-sm"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Car Model *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.carModel}
                    onChange={(e) =>
                      setForm({ ...form, carModel: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white placeholder-dark-600 focus:outline-none focus:border-gold-500/50 transition-colors text-sm"
                    placeholder="BMW M4 2024"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Select Package *
                  </label>
                  <select
                    required
                    value={form.selectedPackage}
                    onChange={(e) =>
                      setForm({ ...form, selectedPackage: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-gold-500/50 transition-colors text-sm appearance-none"
                  >
                    <option value="">Choose a package</option>
                    {packageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white focus:outline-none focus:border-gold-500/50 transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-dark-400 mb-2 font-medium">
                  Additional Notes
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-dark-950 border border-dark-800 text-white placeholder-dark-600 focus:outline-none focus:border-gold-500/50 transition-colors text-sm resize-none"
                  placeholder="Any specific concerns about your car..."
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 gold-gradient text-[#0a0a0a] font-semibold rounded-lg hover:opacity-90 transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Booking Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
