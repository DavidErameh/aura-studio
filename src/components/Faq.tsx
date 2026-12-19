"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CITY_PLACEHOLDER } from "@/lib/siteConfig";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "A single room styling or office refresh usually takes 2 to 3 weeks. A full 3-bedroom apartment or duplex takes 4 to 8 weeks depending on custom carpentry and sourcing.",
  },
  {
    question: `Do you work outside ${CITY_PLACEHOLDER}?`,
    answer: `Yes. While most of our hands-on work is within ${CITY_PLACEHOLDER}, we also travel for full-home and commercial projects across neighbouring states, or provide remote space planning and shopping lists.`,
  },
  {
    question: "How does payment work?",
    answer:
      "We work with clear stage payments: an initial deposit to begin site measurement and procurement, a mid-project milestone payment during installation, and the final balance upon handover.",
  },
  {
    question: "Can I see more of your past work?",
    answer:
      "Yes. Send us a quick message on WhatsApp and let us know the type of space you are planning — we will share recent before-and-after photos and video walkthroughs.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-aura-sand text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-aura-dark/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] px-5 py-4 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-sm sm:text-base font-semibold text-aura-dark">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-aura-muted transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-aura-charcoal/80 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
