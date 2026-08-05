"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  highlight: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    id: "p1",
    title: "The Bel Air Estate",
    category: "Private Residence • 8,500 sq ft",
    highlight: "+35% appraisal value post-renovation",
    image: "/images/project-1.jpg",
  },
  {
    id: "p2",
    title: "Tribeca Architectural Penthouse",
    category: "Turn-Key Styling",
    highlight: "Bespoke millwork & organic stone curation",
    image: "/images/project-2.jpg",
  },
  {
    id: "p3",
    title: "The Solarium Terrace",
    category: "Luxury Hospitality & Private Living",
    highlight: "Indoor-outdoor spatial optimization",
    image: "/images/project-3.jpg",
  },
  {
    id: "p4",
    title: "Mayfair Townhouse",
    category: "Historic Estate Restoration",
    highlight: "Timeless luxury with modern spatial flow",
    image: "/images/hero.jpg",
  },
];

export default function ProjectsCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -420 : 420;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="projects" className="py-24 bg-aura-cream text-aura-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-aura-brass block mb-1">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-wide text-aura-dark">
              Selected Projects
            </h2>
          </div>

          {/* Carousel Arrows (Visible on Tablet & Desktop) */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous Projects"
              className="p-2 text-aura-charcoal/60 hover:text-aura-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next Projects"
              className="p-2 text-aura-charcoal/60 hover:text-aura-dark transition-colors"
            >
              <ArrowRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Projects Layout: Stacked vertically on Mobile (<sm), Horizontal Carousel on Desktop (>=sm) */}
        <div
          ref={scrollContainerRef}
          className="grid grid-cols-1 gap-10 sm:flex sm:space-x-6 lg:space-x-8 sm:overflow-x-auto no-scrollbar sm:scroll-smooth pb-4"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-full sm:w-[360px] md:w-[420px] sm:flex-none group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-4 bg-aura-taupe shadow-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 360px, 420px"
                />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-aura-dark group-hover:text-aura-brass transition-colors mb-1">
                {project.title}
              </h3>
              <p className="font-sans text-xs tracking-widest text-aura-brass uppercase font-medium mb-1">
                {project.category}
              </p>
              <p className="font-sans text-xs text-aura-charcoal/70 font-light leading-relaxed">
                {project.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
