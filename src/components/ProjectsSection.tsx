import { motion, useInView } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

interface Project {
  title: string;
  url: string;
  description: string;
  tech: string[];
  category: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Melange Gift",
    url: "https://melangegift.com",
    description:
      "Premium gifting eCommerce platform with elegant UI, curated collections, and seamless checkout experience for luxury shoppers.",
    tech: ["WordPress", "WooCommerce", "Custom Theme", "Payments"],
    category: "E-Commerce",
    image: "/projects/melange-gift.png",
  },
  {
    title: "TradeZen",
    url: "https://tradezen.co.uk/",
    description:
      "UK-based trading platform with modern dashboard, real-time data integration, candlestick charts, and responsive design.",
    tech: ["WordPress", "Custom Dev", "API", "Dashboard"],
    category: "FinTech",
    image: "/projects/tradezen.png",
  },
  {
    title: "Noho Graphics",
    url: "https://nohographics.co/",
    description:
      "Creative agency portfolio showcasing graphic design work with interactive galleries, smooth animations, and stunning visuals.",
    tech: ["WordPress", "Elementor", "CSS", "Gallery"],
    category: "Portfolio",
    image: "/projects/noho-graphics.png",
  },
  {
    title: "ExpliSoft Tech",
    url: "https://explisofttech.com/",
    description:
      "IT solutions company website featuring service showcases, team profiles, case studies, and lead generation forms.",
    tech: ["WordPress", "PHP", "SEO", "Lead Gen"],
    category: "Corporate",
    image: "/projects/explisoft-tech.png",
  },
  {
    title: "Trooking Fashions",
    url: "https://trookingfashions.com/",
    description:
      "Fashion eCommerce store with advanced product filtering, wishlist features, and mobile-optimized shopping experience.",
    tech: ["WooCommerce", "Custom Theme", "Payments", "Mobile"],
    category: "E-Commerce",
    image: "/projects/trooking-fashions.png",
  },
  {
    title: "Blue Metric Marketing",
    url: "https://bluemetricmarketing.com/",
    description:
      "Digital marketing agency website with case studies, performance dashboards, and conversion-optimized landing pages.",
    tech: ["WordPress", "Meta Ads", "SEO", "Analytics"],
    category: "Marketing",
    image: "/projects/bluemetric-marketing.png",
  },
];

/* ────────── Full-width Showcase Slider ────────── */
const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-scroll
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const current = projects[selectedIndex];

  return (
    <section
      id="projects"
      className="section-padding overflow-hidden"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Stunning websites & apps I've crafted for clients across industries
            — each one built for performance, conversion, and visual impact.
          </p>
        </motion.div>

        {/* Showcase slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {/* Main carousel */}
          <div className="relative group">
            {/* Prev / Next arrows */}
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/80 backdrop-blur-md border border-border/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all opacity-0 group-hover:opacity-100 disabled:opacity-30 disabled:pointer-events-none shadow-lg"
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/80 backdrop-blur-md border border-border/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all opacity-0 group-hover:opacity-100 disabled:opacity-30 disabled:pointer-events-none shadow-lg"
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>

            {/* Embla viewport */}
            <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
              <div className="flex">
                {projects.map((project, i) => (
                  <div
                    key={project.title}
                    className="relative flex-[0_0_100%] min-w-0"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/8] sm:aspect-[16/7] overflow-hidden bg-muted/20">
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.category}`}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />

                      {/* Category badge */}
                      <span className="absolute top-4 left-4 sm:top-6 sm:left-6 px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
                        {project.category}
                      </span>

                      {/* Live demo button top-right */}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-background/80 backdrop-blur-md border border-border/50 text-foreground hover:bg-primary hover:text-primary-foreground transition-all shadow-lg"
                      >
                        Live Demo
                        <ExternalLink size={12} />
                      </a>

                      {/* Bottom content overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                        <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl leading-relaxed line-clamp-2 drop-shadow">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-4">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-md bg-white/10 backdrop-blur-sm text-white/90 border border-white/10"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dot indicators + project selector */}
          <div className="mt-8 flex flex-col items-center gap-6">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === selectedIndex
                      ? "w-8 h-2.5 bg-primary"
                      : "w-2.5 h-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                  aria-label={`Go to project ${i + 1}`}
                />
              ))}
            </div>

            {/* Thumbnail selector strip */}
            <div className="w-full max-w-4xl mx-auto">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                {projects.map((project, i) => (
                  <button
                    key={project.title}
                    onClick={() => scrollTo(i)}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      i === selectedIndex
                        ? "border-primary shadow-lg shadow-primary/20 scale-105"
                        : "border-border/30 hover:border-primary/50 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <span className="absolute bottom-1 left-1 right-1 text-[9px] sm:text-[10px] font-semibold text-white/90 text-center truncate drop-shadow">
                      {project.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
