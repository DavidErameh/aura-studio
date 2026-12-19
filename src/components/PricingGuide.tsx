import { STARTING_PRICE_PLACEHOLDER } from "@/lib/siteConfig";

export default function PricingGuide() {
  return (
    <section id="pricing" className="py-16 sm:py-20 bg-aura-taupe text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-aura-cream rounded-2xl p-7 sm:p-10 border border-aura-dark/10 text-center">
        <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
          Pricing Guide
        </p>
        <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark mb-4">
          Projects start from {STARTING_PRICE_PLACEHOLDER}
        </h2>
        <p className="text-sm sm:text-base text-aura-charcoal/80 max-w-xl mx-auto leading-relaxed">
          Final cost depends on the number of rooms, furniture choices, and whether structural or electrical work is needed. We give you a clear, written breakdown before any work begins.
        </p>
      </div>
    </section>
  );
}
