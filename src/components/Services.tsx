import { Home, Paintbrush, LayoutGrid, Armchair } from "lucide-react";

const services = [
  {
    title: "Full-home design",
    description:
      "Complete interior design from floor layout to final finishing for new builds, duplexes, and full renovations.",
    icon: Home,
  },
  {
    title: "Decoration and styling",
    description:
      "Curtains, rugs, wall art, paint colours, and lighting that pull an existing room together without breaking walls.",
    icon: Paintbrush,
  },
  {
    title: "Space planning",
    description:
      "Smart furniture arrangement and storage planning so every square metre feels open, practical, and easy to move through.",
    icon: LayoutGrid,
  },
  {
    title: "Furnishing and installation",
    description:
      "Sourcing quality furniture, custom carpentry, delivery coordination, and full on-site setup before handover.",
    icon: Armchair,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-aura-taupe text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
            What We Do
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-aura-cream rounded-xl p-6 border border-aura-dark/10"
              >
                <div className="w-11 h-11 rounded-lg bg-aura-dark text-aura-brass flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-aura-dark mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-aura-charcoal/80 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
