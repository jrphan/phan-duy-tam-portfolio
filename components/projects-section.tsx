"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const projects = [
    {
      category: "ENTERPRISE PLATFORM",
      year: "2024",
      title: "ENTERPRISE CRM PLATFORM",
      subtitle: "uCRM V4",
      description:
        "Architected and spearheaded migration to modern Monorepo architecture using Turborepo. Developed JSON-driven Dynamic Form Engine enabling runtime field configuration. Reduced feature delivery time by 50%.",
      tech: [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "React Query",
        "Tailwind CSS",
      ],
      link: "#",
      image: "/modern-crm-dashboard.jpg",
    },
    {
      category: "BANKING PORTAL",
      year: "2024",
      title: "EXIMBANK CUSTOMER PORTAL",
      subtitle: "dvkh.eximbank.com.vn",
      description:
        "Delivered high-security banking portal using Next.js App Router with Server-Side Rendering. Ensured SEO optimization and instant initial load for banking customers with strict security compliance.",
      tech: ["Next.js", "SSR", "TypeScript", "Ant Design", "Security"],
      link: "https://dvkh.eximbank.com.vn",
      image: "/banking-portal-interface.jpg",
    },
    {
      category: "BANKING PORTAL",
      year: "2024",
      title: "VIETINBANK CONTACT PORTAL",
      subtitle: "contact.vietinbank.vn",
      description:
        "Built customer-facing portal for news updates, support tickets, and feedback. Optimized ticket lookup system for secure and instant information retrieval for banking clients.",
      tech: ["Next.js", "TypeScript", "MongoDB", "REST API", "Tailwind"],
      link: "https://contact.vietinbank.vn",
      image: "/customer-portal-banking.jpg",
    },
    {
      category: "E-COMMERCE PLATFORM",
      year: "2025",
      title: "CONSTRUCTION E-COMMERCE",
      subtitle: "hailinh.com.vn",
      description:
        "End-to-end e-commerce platform handling 10,000+ SKUs. Achieved 95+ Lighthouse score with next-gen image formats and ISR. Architected scalable MongoDB + Prisma schema with sub-second query times.",
      tech: ["Next.js", "MongoDB", "Prisma", "ISR", "WebP"],
      link: "https://hailinh.com.vn",
      image: "/ecommerce-construction-materials.jpg",
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!container || !scrollContainer) return;

    let targetScrollLeft = 0;
    let currentScrollLeft = 0;
    let animationFrameId: number;
    let isAnimating = false;

    const smoothScroll = () => {
      const diff = targetScrollLeft - currentScrollLeft;
      const damping = 0.08; // Lower value = smoother but slower

      currentScrollLeft += diff * damping;
      scrollContainer.scrollLeft = currentScrollLeft;

      if (Math.abs(diff) > 0.1) {
        animationFrameId = requestAnimationFrame(smoothScroll);
      } else {
        isAnimating = false;
      }
    };

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollHeight =
        scrollContainer.scrollWidth - scrollContainer.clientWidth;

      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress =
          Math.abs(rect.top) / (rect.height - window.innerHeight);
        const clampedProgress = Math.max(0, Math.min(1, progress));

        targetScrollLeft = scrollHeight * clampedProgress;

        if (!isAnimating) {
          isAnimating = true;
          animationFrameId = requestAnimationFrame(smoothScroll);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initialize on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex h-screen snap-x snap-mandatory overflow-x-auto"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex h-screen w-screen flex-shrink-0 snap-center snap-always"
            >
              <div className="flex w-full flex-col justify-between p-8 md:w-1/2 md:p-16 lg:p-24">
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="border-3 border-black bg-primary px-4 py-2">
                      <span className="text-sm font-black uppercase text-primary-foreground">
                        {project.category}
                      </span>
                    </div>
                    <span className="text-base font-black">
                      // {project.year}
                    </span>
                  </div>

                  <h3 className="mb-3 text-4xl font-black uppercase leading-tight md:text-6xl lg:text-7xl">
                    {project.title}
                  </h3>
                  <p className="mb-8 text-xl font-bold text-muted-foreground md:text-2xl">
                    {project.subtitle}
                  </p>

                  <p className="mb-10 text-lg font-medium leading-relaxed md:text-xl">
                    {project.description}
                  </p>

                  <div className="mb-10 flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="border-2 border-black bg-accent px-4 py-2 text-base font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-fit items-center gap-2 border-4 border-black bg-primary px-8 py-4 text-lg font-black uppercase text-primary-foreground transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
                >
                  View Case Study
                  <ExternalLink className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="hidden w-1/2 border-l-4 border-black md:block">
                <div className="relative h-full w-full overflow-hidden bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

