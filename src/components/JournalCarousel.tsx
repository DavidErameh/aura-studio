"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface JournalArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
}

const articles: JournalArticle[] = [
  {
    id: "j1",
    title: "How Interior Styling Maximizes Property Appraisal",
    excerpt: "Discover the 4 architectural design levers top estate developers use to increase valuation prior to market listing.",
    image: "/images/journal-1.jpg",
  },
  {
    id: "j2",
    title: "The Art of Natural Light & Organic Stone Curation",
    excerpt: "Why warm minimalist textures outperform traditional luxury decor in ultra-high-net-worth private residences.",
    image: "/images/journal-2.jpg",
  },
  {
    id: "j3",
    title: "Turn-Key Interior Execution: From Concept to Reveal",
    excerpt: "Inside our white-glove process for executing complex residential styling projects on aggressive timelines.",
    image: "/images/journal-3.jpg",
  },
  {
    id: "j4",
    title: "Designing for Distinction in Modern Architecture",
    excerpt: "Combining spatial geometry, tailored lighting, and bespoke furniture for timeless residential environments.",
    image: "/images/hero.jpg",
  },
];

export default function JournalCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="journal" className="py-24 bg-aura-cream text-aura-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-aura-brass block mb-1">
              Editorial Insights
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-wide text-aura-dark">
              Journal & Insights
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous Articles"
              className="p-2 text-aura-charcoal/60 hover:text-aura-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next Articles"
              className="p-2 text-aura-charcoal/60 hover:text-aura-dark transition-colors"
            >
              <ArrowRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Article Cards Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 lg:space-x-8 overflow-x-auto no-scrollbar scroll-smooth pb-6"
        >
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex-none w-[82vw] sm:w-[320px] md:w-[380px] bg-aura-taupe/40 p-5 rounded-sm flex flex-col justify-between group cursor-pointer border border-aura-brass/10 hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden mb-5 bg-aura-taupe">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 82vw, 380px"
                  />
                </div>
                <h3 className="font-serif text-lg md:text-xl font-normal mb-3 text-aura-dark group-hover:text-aura-brass transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-aura-charcoal/75 font-light leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div>
                <span className="inline-block text-[11px] uppercase tracking-widest font-sans font-medium text-aura-dark hover:text-aura-brass underline underline-offset-4 decoration-aura-brass/50 transition-colors">
                  Read Insights
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Dot Pagination */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          <span className="w-2 h-2 rounded-full bg-aura-brass" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-aura-brass/40" />
        </div>
      </div>
    </section>
  );
}
