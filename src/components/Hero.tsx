"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToFooter = (e: React.MouseEvent) => {
    e.preventDefault();
    const footer = document.getElementById("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Hero Image with Reduced Brightness */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Aura Studio Luxury Interior Design Living Room"
          fill
          priority
          className="object-cover object-center scale-105 brightness-[0.68] filter"
          sizes="100vw"
        />
        {/* Luxury Vignette & Darkening Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/75" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.25em] font-normal uppercase mb-4 drop-shadow-lg">
          AURA STUDIO
        </h1>

        <p className="font-sans text-xs md:text-sm tracking-[0.3em] font-semibold uppercase text-aura-brass mb-6 drop-shadow">
          INTERIOR STYLING & ARCHITECTURAL CURATION
        </p>

        <p className="font-sans text-sm md:text-base font-light tracking-wide text-white/95 max-w-2xl leading-relaxed mb-8 drop-shadow">
          We turn architectural vision into high-yield, turn-key living environments. Curated for private clients, luxury residences, and premier developers.
        </p>

        {/* Liquid Glass CTA Button - Square with Rounded Corners */}
        <a
          href="#footer"
          onClick={scrollToFooter}
          className="inline-flex items-center space-x-3 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md hover:bg-black/40 text-white shadow-2xl px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-sans font-medium transition-all duration-500 group"
        >
          <span>Talk to an agent</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Subtle Bottom Scroll Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center opacity-75 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-widest text-white/80 mb-2">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
}
