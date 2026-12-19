import Image from "next/image";

interface ProjectItem {
  id: string;
  title: string;
  spaceType: string;
  sizeSqm: string;
  summary: string;
  image: string;
  alt: string;
}

const projects: ProjectItem[] = [
  {
    id: "living-room",
    title: "Warm Family Living Room",
    spaceType: "Living Room",
    sizeSqm: "38 sqm",
    summary:
      "Comfortable curved seating, custom curtains, and soft layered lighting for everyday family living.",
    image: "/images/project-living.webp",
    alt: "Warm Nigerian family living room with neutral sofa, wood coffee table, and natural light",
  },
  {
    id: "bedroom",
    title: "Calm Master Bedroom",
    spaceType: "Bedroom",
    sizeSqm: "26 sqm",
    summary:
      "Built-in wardrobe storage, breathable linen bedding, and warm bedside lighting for proper rest.",
    image: "/images/project-bedroom.webp",
    alt: "Calm master bedroom with warm neutral walls, timber bed frame, and soft curtains",
  },
  {
    id: "kitchen",
    title: "Modern Family Kitchen",
    spaceType: "Kitchen",
    sizeSqm: "22 sqm",
    summary:
      "Durable cabinetry, easy-to-clean countertops, and smart pantry storage built for daily cooking.",
    image: "/images/project-kitchen.webp",
    alt: "Modern Nigerian home kitchen with warm wood cabinets, island counter, and pendant lighting",
  },
  {
    id: "office",
    title: "Executive Home Office",
    spaceType: "Office",
    sizeSqm: "18 sqm",
    summary:
      "Quiet workspace with custom shelving, tidy cable routing, and natural light for focused work.",
    image: "/images/project-office.webp",
    alt: "Home office workspace with solid wood desk, ergonomic chair, and built-in bookshelves",
  },
  {
    id: "shop-fitout",
    title: "Boutique Shop Fit-Out",
    spaceType: "Shop Fit-out",
    sizeSqm: "65 sqm",
    summary:
      "Welcoming reception counter, clear product display shelving, and warm lighting that invites customers in.",
    image: "/images/project-shop.webp",
    alt: "Modern boutique retail shop interior with wooden display shelves and warm reception counter",
  },
];

export default function ProjectsCarousel() {
  return (
    <section id="projects" className="py-16 sm:py-20 bg-aura-cream text-aura-charcoal px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest font-semibold text-aura-muted mb-2">
            Portfolio Preview
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold text-aura-dark">
            Selected Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-white rounded-xl overflow-hidden border border-aura-dark/10 shadow-sm flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] bg-aura-taupe">
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-aura-dark/85 text-white text-[11px] font-medium tracking-wide">
                  Sample project
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-aura-muted mb-1.5">
                    <span>{project.spaceType}</span>
                    <span>{project.sizeSqm}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-aura-dark mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-aura-charcoal/80 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
