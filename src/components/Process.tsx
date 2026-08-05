export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Spatial Audit & Strategy",
      description: "We analyze your layout, daylighting, and investment objectives to engineer a high-impact design roadmap.",
      icon: (
        <svg className="w-20 h-20 text-aura-dark/70 stroke-[1]" viewBox="0 0 64 64" fill="none" stroke="currentColor">
          <rect x="8" y="12" width="48" height="40" rx="2" strokeWidth="1.5" />
          <path d="M16 22h32M16 32h24M16 42h16" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="44" cy="38" r="4" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Material Curation & Sourcing",
      description: "Direct procurement of rare organic stone, custom millwork, and fine furnishings with zero timeline friction.",
      icon: (
        <svg className="w-20 h-20 text-aura-dark/70 stroke-[1]" viewBox="0 0 64 64" fill="none" stroke="currentColor">
          <path d="M12 48L24 16L36 48M17 36h14" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="38" y="24" width="18" height="24" rx="1" strokeWidth="1.5" />
          <path d="M44 20v4M50 20v4" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "White-Glove Turn-Key Delivery",
      description: "Precise spatial installation, lighting calibration, and final architectural reveal. Delivered on schedule.",
      icon: (
        <svg className="w-20 h-20 text-aura-dark/70 stroke-[1]" viewBox="0 0 64 64" fill="none" stroke="currentColor">
          <path d="M10 44V20a4 4 0 014-4h36a4 4 0 014 4v24" strokeWidth="1.5" />
          <path d="M6 44h52v8H6z" strokeWidth="1.5" />
          <circle cx="32" cy="28" r="6" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="process" className="py-24 lg:py-32 bg-aura-sand text-aura-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-aura-brass block mb-2">
            Seamless Execution
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-wide text-aura-dark">
            Our Turn-Key Process
          </h2>
        </div>

        {/* 3 Step Process Grid with Arrows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 items-start relative">
          {steps.map((step, idx) => (
            <div key={step.number} className="flex flex-col items-center text-center relative px-4 group">
              {/* Illustration Icon */}
              <div className="mb-6 p-4 rounded-full bg-aura-cream/50 border border-aura-brass/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                {step.icon}
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-xl md:text-2xl font-normal mb-3 text-aura-dark">
                {step.title}
              </h3>
              <p className="font-sans text-xs md:text-sm text-aura-charcoal/80 font-light leading-relaxed max-w-xs">
                {step.description}
              </p>

              {/* Arrow Connector between steps for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/3 -right-4 lg:-right-6 text-aura-brass/60 font-serif text-2xl select-none">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Decorative Dot Pagination */}
        <div className="flex justify-center items-center space-x-2 mt-16">
          <span className="w-2 h-2 rounded-full bg-aura-brass" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
        </div>
      </div>
    </section>
  );
}
