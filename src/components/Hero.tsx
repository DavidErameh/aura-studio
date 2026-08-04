import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Aura Studio Luxury Interior Design Living Room"
          fill
          priority
          className="object-cover object-center scale-105 animate-fade-in"
          sizes="100vw"
        />
        {/* Soft Luxury Vignette & Darkening Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.25em] font-normal uppercase mb-4 drop-shadow-md">
          AURA STUDIO
        </h1>
        <p className="font-sans text-xs md:text-sm tracking-[0.35em] font-light uppercase text-white/90 drop-shadow">
          LUXURY INTERIOR STYLING STUDIO
        </p>
      </div>

      {/* Subtle Bottom Scroll Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center opacity-75 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-widest text-white/80 mb-2">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
}
