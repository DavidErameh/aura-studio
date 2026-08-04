"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import VideoModal from "./VideoModal";

export default function Philosophy() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section id="philosophy" className="py-24 lg:py-32 bg-aura-taupe text-aura-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Text Copy */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-wide mb-6 text-aura-dark">
                Our Philosophy
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-aura-charcoal/80 mb-8 font-light max-w-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <div>
                <button
                  onClick={() => setIsVideoOpen(true)}
                  className="inline-flex items-center text-xs uppercase tracking-[0.25em] font-sans font-medium text-aura-dark hover:text-aura-brass border-b border-aura-dark/40 hover:border-aura-brass pb-1 transition-all group"
                >
                  VIEW VIDEO
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Video Thumbnail Container */}
            <div className="lg:col-span-7">
              <div
                onClick={() => setIsVideoOpen(true)}
                className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg group cursor-pointer"
              >
                <Image
                  src="/images/philosophy.jpg"
                  alt="Aura Studio Philosophy Interior Space"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

                {/* Play Button Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/40 backdrop-blur-sm group-hover:bg-white/60 flex items-center justify-center transition-all transform group-hover:scale-110 shadow-lg border border-white/40">
                    <Play className="w-6 h-6 text-white fill-white translate-x-[1px]" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Video Modal Trigger */}
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </>
  );
}
