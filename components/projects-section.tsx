"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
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
      image: "/ucrm.png",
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
      image: "/eximbank.png",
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
      image: "/vtb.png",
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
      image: "/hailinh.png",
    },
  ];

  // Use Framer Motion's scroll progress instead of manual scroll listeners
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map vertical scroll progress to horizontal translation (one full screen per project)
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(projects.length - 1) * 100}%`]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      ref={containerRef}
      className="relative h-[400vh] bg-[#fffcf2]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Invisible heading for accessibility & SEO; visually handled by per-slide titles */}
        <h2 id="projects-heading" className="sr-only">
          Featured Projects and Case Studies
        </h2>

        <motion.div className="flex h-screen" style={{ x }}>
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

              {/* Right visual panel - soft warm yellow theme, sharing same background as left */}
              <div className="hidden w-1/2 md:block relative">
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-[0.03]">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
                      backgroundSize: "40px 40px",
                    }}
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-50/25 to-amber-100/25" />

                <div className="flex h-full w-full items-center justify-center p-8 relative z-10">
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.9 }
                    }
                    transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                  >
                    {/* Animated decorative background elements */}
                    <motion.div
                      className="pointer-events-none absolute -left-10 -top-6 h-32 w-32 rotate-12 rounded-xl border-2 border-dashed border-amber-300/30 bg-gradient-to-br from-amber-100/40 to-amber-50/20 backdrop-blur-sm"
                      animate={{
                        rotate: [12, 18, 12],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.div
                      className="pointer-events-none absolute -right-6 bottom-6 h-20 w-20 rotate-[-15deg] rounded-xl border-2 border-dashed border-amber-300/30 bg-gradient-to-br from-amber-50/30 to-amber-50/10 backdrop-blur-sm"
                      animate={{
                        rotate: [-15, -20, -15],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                      }}
                    />
                    <motion.div
                      className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full border-2 border-dashed border-amber-400/30 bg-amber-50/50 backdrop-blur-sm"
                      animate={{
                        rotate: [45, 90, 45],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                    />

                    {/* Main image container */}
                    <motion.div className="relative overflow-hidden rounded-3xl border-4 border-black bg-gradient-to-br from-white via-amber-50 to-amber-100 p-6 shadow-[12px_12px_0px_rgba(0,0,0,0.8),0_0_0_1px_rgba(0,0,0,0.1)] rotate-[-8deg] transition-all duration-700 ease-out">
                      {/* Animated border glow */}
                      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-200/60 via-amber-300/70 to-amber-200/60 opacity-0 blur-xl transition-opacity duration-700 -z-10" />

                      {/* Inner glow effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-50/80 via-transparent to-amber-100/80 opacity-0 transition-opacity duration-700" />

                      {/* Subtle texture overlay */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-[0.02] mix-blend-overlay"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                      />

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={
                          isInView
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 20 }
                        }
                        transition={{
                          duration: 0.8,
                          delay: index * 0.15 + 0.5,
                        }}
                      >
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="relative z-10 h-full w-auto max-h-[600px] min-h-[280px] object-contain transition-transform duration-700"
                          loading="lazy"
                          width={1000}
                          height={1000}
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
