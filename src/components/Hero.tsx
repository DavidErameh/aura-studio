"use client";

import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { useBusinessName } from "./BusinessNameProvider";
import { DESIGNER_PHONE_HREF, getDesignerWhatsAppUrl } from "@/lib/siteConfig";

export default function Hero() {
  const businessName = useBusinessName();
  const whatsappUrl = getDesignerWhatsAppUrl(
    `Hello ${businessName}, I saw your website and I'd like to talk about an interior design project.`
  );

  return (
    <section
      id="hero"
      className="relative w-full min-h-[540px] sm:min-h-[620px] flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.webp"
          alt="Warm, well-arranged Nigerian living room with neutral seating and natural daylight"
          width={1280}
          height={720}
          priority
          className="w-full h-full object-cover object-center brightness-[0.62]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white max-w-2xl mx-auto flex flex-col items-center">
        <p
          data-biz
          className="text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-aura-brass mb-3"
        >
          {businessName}
        </p>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
          Turning your ideas into a comfortable, beautiful home.
        </h1>

        <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed mb-8">
          Practical interior design, styling, and full furnishing for homes, apartments, and offices — planned around your budget and delivered on time.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#1E6B47] hover:bg-[#175438] text-white text-sm font-semibold transition-colors shadow-lg"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={DESIGNER_PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl border border-white/35 bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call us</span>
          </a>
        </div>
      </div>
    </section>
  );
}
