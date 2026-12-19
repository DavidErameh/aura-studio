"use client";

import { MessageCircle } from "lucide-react";
import { getDesignerWhatsAppUrl } from "@/lib/siteConfig";
import { useBusinessName } from "./BusinessNameProvider";

const steps = [
  {
    number: "01",
    title: "Send us your space & budget",
    description:
      "Share photos or a short video of your rooms on WhatsApp, along with your preferred style and target budget.",
  },
  {
    number: "02",
    title: "Review layout & material options",
    description:
      "We visit the site, take measurements, and present clear room layouts, colour palettes, and an itemised quote.",
  },
  {
    number: "03",
    title: "We furnish, style & hand over",
    description:
      "Our team handles sourcing, carpentry, installation, and final styling so you walk into a finished space.",
  },
];

export default function Process() {
  const businessName = useBusinessName();
  const whatsappUrl = getDesignerWhatsAppUrl(
    `Hello ${businessName}, I'd like to discuss how we can get started on my space.`
  );

  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-aura-sand text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
            Simple Process
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-xl p-6 border border-aura-dark/10"
            >
              <span className="inline-block text-xs font-bold tracking-widest text-aura-brass bg-aura-dark px-2.5 py-1 rounded-md mb-4">
                STEP {step.number}
              </span>
              <h3 className="text-lg font-semibold text-aura-dark mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-aura-charcoal/80 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#1E6B47] hover:bg-[#175438] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Chat with us on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
