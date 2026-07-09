"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How much does car detailing cost?",
    answer:
      "At DETAILING LAB, detailing packages range from $149 to $1,199 depending on the service level, paint condition, and protection package you choose.",
  },
  {
    question: "Where is DETAILING LAB located?",
    answer:
      "DETAILING LAB is located at 123 Premium Lane, in the Luxury District. Our studio features full LED inspection lighting and a clean, controlled environment.",
  },
  {
    question: "What are the business hours?",
    answer:
      "DETAILING LAB is open daily from 9:00 AM to 7:00 PM. We recommend booking in advance to secure your preferred time slot.",
  },
  {
    question: "Do you offer ceramic coating?",
    answer:
      "Yes. DETAILING LAB offers Ceramic Shield 6 and Ceramic Shield 12 packages for ceramic protection, gloss enhancement, and long-lasting paint care.",
  },
  {
    question: "Do you offer paint correction?",
    answer:
      "Yes. Our Paint Revival package includes paint decontamination, swirl mark reduction, multistage machine polishing, gloss restoration, and wax finishing.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "You can book directly through our website using the booking form. Fill in your details, select a package, and our team will confirm your appointment.",
  },
  {
    question: "Which package should I choose if I'm not sure?",
    answer:
      'Choose "Not Sure / Need Recommendation" in the booking form and send your car details. DETAILING LAB will recommend a suitable package based on your car\'s condition.',
  },
  {
    question: "Do you offer interior and exterior detailing?",
    answer:
      "Yes. DETAILING LAB offers both interior and exterior detailing, including vacuuming, dressing, washing, wheel cleaning, tyre dressing, paint polishing, and protection.",
  },
  {
    question: "Is PPF available?",
    answer:
      "PPF (Paint Protection Film) is launching soon at DETAILING LAB. You can inquire about availability through our booking form or contact us directly.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-24 lg:py-32 section-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Helpful Answers
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass-card rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left group"
              >
                <span className="text-sm sm:text-base font-medium text-dark-200 pr-4 group-hover:text-gold-300 transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gold-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-5 pb-5 text-sm text-dark-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
