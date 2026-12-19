const testimonials = [
  {
    id: "t1",
    quote:
      "They turned our bare 3-bedroom apartment into a warm home in four weeks. Every carpenter and painter showed up on time.",
    author: "Tunde A.",
    location: "Lekki, Lagos",
  },
  {
    id: "t2",
    quote:
      "I sent photos on WhatsApp and they worked strictly within my budget. No hidden charges and the living room looks just like the plan.",
    author: "Amina B.",
    location: "Wuse II, Abuja",
  },
  {
    id: "t3",
    quote:
      "Our boutique shop layout doubled our display space without feeling crowded. Customers ask who designed the store every week.",
    author: "Chidinma O.",
    location: "Bodija, Ibadan",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-aura-cream text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
            Client Feedback
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark">
            What Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white rounded-xl p-6 border border-aura-dark/10 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-aura-taupe text-aura-charcoal/80 mb-4">
                  Sample testimonial
                </span>
                <p className="text-sm text-aura-charcoal/90 leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="text-xs font-semibold text-aura-dark">
                {item.author}{" "}
                <span className="font-normal text-aura-muted">
                  - {item.location}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
