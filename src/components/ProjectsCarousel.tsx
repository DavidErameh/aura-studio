"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    id: "p1",
    title: "The Coastal Residence",
    category: "High-end Homes",
    image: "/images/project-1.jpg",
  },
  {
    id: "p2",
    title: "Sanctuary Haven",
    category: "High-end Homes",
    image: "/images/project-2.jpg",
  },
  {
    id: "p3",
    title: "The Solarium Terrace",
    category: "High-end Projects",
    image: "/images/project-3.jpg",
  },
  {
    id: "p4",
    title: "Villa Lumina",
    category: "High-end Architecture",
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
        {/* Section Header with Arrows */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-wide text-aura-dark">
            Selected Projects
          </h2>

          <div className="flex items-center space-x-4">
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

        {/* Horizontal Carousel List */}
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 lg:space-x-8 overflow-x-auto no-scrollbar scroll-smooth pb-4"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex-none w-[82vw] sm:w-[360px] md:w-[420px] group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-4 bg-aura-taupe">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 82vw, 420px"
                />
              </div>
              <p className="font-sans text-xs tracking-widest text-aura-charcoal/70 uppercase">
                {project.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
