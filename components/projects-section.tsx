"use client";

import { useState, useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { ExternalLink, Gauge, Sparkles, Maximize2, X } from "lucide-react";
import Image from "next/image";

interface ProjectView {
  label: string;
  shortLabel?: string;
  src: string;
  caption: string;
  badge: string;
}

interface ProjectItem {
  category: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  link: string;
  views: ProjectView[];
  lighthouseScores?: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
    metrics: { label: string; value: string }[];
  };
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const [activeViews, setActiveViews] = useState<Record<number, number>>({
    0: 0,
    4: 0,
  });

  const [modalImage, setModalImage] = useState<{
    src: string;
    title: string;
    badge: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const setActiveView = (projectIdx: number, viewIdx: number) => {
    setActiveViews((prev) => ({ ...prev, [projectIdx]: viewIdx }));
  };

  const projects: ProjectItem[] = [
    {
      category: "E-COMMERCE & ADMIN",
      year: "2026",
      title: "MOALIFEPLUS & GPGA MALL",
      subtitle: "store.gpgamall.com • MoAdata Vietnam",
      description:
        "Spearheaded frontend architecture for an international Korean E-commerce ecosystem. Re-engineered and customized the Saleor Admin dashboard (MOAlifeplus) using React.js/TypeScript for merchant order fulfillment and back-office operations. Architected the high-converting customer Storefront (GPGA Mall) using Next.js (App Router, SSR/ISR) with seamless payment gateway integration.",
      tech: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Saleor Admin",
        "GraphQL",
        "Tailwind CSS",
      ],
      link: "https://store.gpgamall.com",
      views: [
        {
          label: "Storefront (GPGA Mall)",
          shortLabel: "Storefront",
          src: "/gpgamall-storefront.jpg",
          caption:
            "Customer-facing Korean E-commerce Storefront built with Next.js App Router (SSR/ISR)",
          badge: "STOREFRONT • NEXT.JS",
        },
        {
          label: "Admin Dashboard (MOAlifeplus)",
          shortLabel: "Saleor Admin",
          src: "/moalifeplus.jpg",
          caption:
            "Customized Saleor Admin & Backoffice Dashboard (React.js, TypeScript)",
          badge: "SALEOR ADMIN • REACT.JS",
        },
      ],
    },
    {
      category: "E-COMMERCE PLATFORM",
      year: "2025",
      title: "CONSTRUCTION E-COMMERCE",
      subtitle: "hailinh.com.vn",
      description:
        "End-to-end e-commerce platform handling 10,000+ SKUs. Achieved top-tier Google PageSpeed Insights & Lighthouse scores (94 Perf, 97 A11y, 100 Best Practices, 100 SEO, 0.6s LCP) via next-gen WebP formats, dynamic imports, and Next.js ISR. Architected scalable MongoDB + Prisma schema with sub-second queries.",
      tech: ["Next.js", "MongoDB", "Prisma", "ISR", "WebP", "Core Web Vitals"],
      link: "https://hailinh.com.vn",
      lighthouseScores: {
        performance: 94,
        accessibility: 97,
        bestPractices: 100,
        seo: 100,
        metrics: [
          { label: "FCP", value: "0.3s" },
          { label: "LCP", value: "0.6s" },
          { label: "TBT", value: "200ms" },
          { label: "CLS", value: "0" },
        ],
      },
      views: [
        {
          label: "E-Commerce Storefront",
          shortLabel: "Storefront",
          src: "/hailinh.png",
          caption:
            "Production e-commerce platform managing 10,000+ SKUs with Next.js ISR",
          badge: "STOREFRONT • 10K+ SKUS",
        },
        {
          label: "PageSpeed Insights (94+)",
          shortLabel: "Lighthouse 94+",
          src: "/hailinh-pagespeed.jpg",
          caption:
            "Official Google PageSpeed Insights audit: 94 Performance, 0.6s LCP, 0 CLS",
          badge: "GOOGLE AUDIT: 94 PERF",
        },
      ],
    },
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
      views: [
        {
          label: "CRM Dashboard",
          shortLabel: "CRM Platform",
          src: "/ucrm.png",
          caption:
            "Enterprise CRM Platform V4 with Dynamic Form Engine & Monorepo Architecture",
          badge: "MONOREPO • TURBOREPO",
        },
      ],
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
      views: [
        {
          label: "Banking Portal",
          shortLabel: "Banking Portal",
          src: "/eximbank.png",
          caption:
            "Eximbank customer service portal with SSR and enterprise security",
          badge: "BANKING SSR • NEXT.JS",
        },
      ],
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
      views: [
        {
          label: "Contact Portal",
          shortLabel: "Contact Portal",
          src: "/vtb.png",
          caption: "Vietinbank contact and ticket tracking portal",
          badge: "PORTAL • NEXT.JS",
        },
      ],
    },
  ];

  // Map vertical scroll progress to horizontal translation (one full screen per project)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(projects.length - 1) * 100}%`],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      ref={containerRef}
      style={{ height: `${projects.length * 100}vh` }}
      className="relative bg-[#fffcf2]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Invisible heading for accessibility & SEO */}
        <h2 id="projects-heading" className="sr-only">
          Featured Projects and Case Studies
        </h2>

        <motion.div className="flex h-screen" style={{ x }}>
          {projects.map((project, index) => {
            const currentViewIdx = activeViews[index] ?? 0;
            const currentView =
              project.views[currentViewIdx] || project.views[0];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex h-screen w-screen flex-shrink-0 snap-center snap-always overflow-y-auto md:overflow-hidden"
              >
                {/* Left Column: Details & Controls */}
                <div className="flex w-full flex-col justify-between p-6 sm:p-8 md:w-[44%] lg:w-[42%] md:p-8 lg:p-10 xl:p-12 overflow-y-auto">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <div className="border-3 border-black bg-primary px-3 py-1.5 sm:px-4 sm:py-2">
                        <span className="text-xs sm:text-sm font-black uppercase text-primary-foreground">
                          {project.category}
                        </span>
                      </div>
                      <span className="text-sm sm:text-base font-black">
                        // {project.year}
                      </span>
                    </div>

                    <h3 className="mb-2 text-3xl font-black uppercase leading-tight md:text-4xl lg:text-5xl xl:text-6xl">
                      {project.title}
                    </h3>
                    <p className="mb-4 text-base font-bold text-muted-foreground md:text-lg lg:text-xl">
                      {project.subtitle}
                    </p>

                    <p className="mb-6 text-sm font-medium leading-relaxed md:text-base lg:text-lg">
                      {project.description}
                    </p>

                    {/* Google PageSpeed Insights Scorecard Widget for Hải Linh */}
                    {project.lighthouseScores && (
                      <div className="mb-6 border-3 border-black bg-emerald-50/90 p-3 sm:p-4 brutalist-shadow-sm">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2">
                            <Gauge className="h-4 w-4 text-emerald-700" />
                            <span className="text-xs font-black uppercase tracking-wider text-emerald-950">
                              Google PageSpeed Insights Verified
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveView(index, currentViewIdx === 1 ? 0 : 1)
                            }
                            className="cursor-pointer border-2 border-black bg-white px-2 py-1 text-[11px] font-black uppercase hover:bg-emerald-200 transition-colors"
                          >
                            {currentViewIdx === 1
                              ? "← View Storefront"
                              : "View Audit Proof ↗"}
                          </button>
                        </div>

                        <div className="grid grid-cols-4 gap-2 mb-2.5">
                          <div className="flex flex-col items-center justify-center border-2 border-emerald-600 bg-white p-2 rounded text-center">
                            <span className="text-lg sm:text-xl font-black text-emerald-600">
                              {project.lighthouseScores.performance}
                            </span>
                            <span className="text-[10px] font-bold uppercase text-gray-600">
                              Performance
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center border-2 border-emerald-600 bg-white p-2 rounded text-center">
                            <span className="text-lg sm:text-xl font-black text-emerald-600">
                              {project.lighthouseScores.accessibility}
                            </span>
                            <span className="text-[10px] font-bold uppercase text-gray-600">
                              Accessibility
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center border-2 border-emerald-600 bg-white p-2 rounded text-center">
                            <span className="text-lg sm:text-xl font-black text-emerald-600">
                              {project.lighthouseScores.bestPractices}
                            </span>
                            <span className="text-[10px] font-bold uppercase text-gray-600">
                              Practices
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center border-2 border-emerald-600 bg-white p-2 rounded text-center">
                            <span className="text-lg sm:text-xl font-black text-emerald-600">
                              {project.lighthouseScores.seo}
                            </span>
                            <span className="text-[10px] font-bold uppercase text-gray-600">
                              SEO
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-emerald-950 border-t border-emerald-300/60 pt-2">
                          {project.lighthouseScores.metrics.map((m, mIdx) => (
                            <span
                              key={mIdx}
                              className="inline-flex items-center gap-1"
                            >
                              <span className="text-emerald-700">
                                {m.label}:
                              </span>
                              <span className="font-black text-black">
                                {m.value}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Dual Platform Selector Widget for MoAdata */}
                    {project.views.length > 1 && !project.lighthouseScores && (
                      <div className="mb-6 border-3 border-black bg-amber-100/90 p-3 brutalist-shadow-sm">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5 text-primary" />
                            Dual Platform Architecture
                          </span>
                          <span className="text-[11px] font-bold text-amber-900 border border-amber-400 bg-amber-50 px-2 py-0.5">
                            South Korea Market
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.views.map((v, vIdx) => {
                            const isActive = currentViewIdx === vIdx;
                            return (
                              <button
                                key={vIdx}
                                type="button"
                                onClick={() => setActiveView(index, vIdx)}
                                className={`cursor-pointer border-2 border-black px-3 py-1.5 text-xs font-black uppercase transition-all ${
                                  isActive
                                    ? "bg-primary text-primary-foreground shadow-[2px_2px_0px_#000]"
                                    : "bg-white text-black hover:bg-amber-200"
                                }`}
                              >
                                {v.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border-2 border-black bg-accent px-3 py-1 text-xs sm:text-sm font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Mobile Image Preview Card */}
                    <div className="block md:hidden mb-6">
                      <div className="border-3 border-black bg-white p-3 brutalist-shadow-sm">
                        <div
                          onClick={() =>
                            setModalImage({
                              src: currentView.src,
                              title: project.title,
                              badge: currentView.badge,
                              caption: currentView.caption,
                            })
                          }
                          className="relative aspect-[16/10] sm:aspect-[16/9] w-full min-h-[220px] overflow-hidden border-2 border-black cursor-zoom-in"
                        >
                          <Image
                            src={currentView.src}
                            alt={currentView.label}
                            fill
                            className="object-contain bg-gray-50"
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="border border-black bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase">
                            {currentView.badge}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {project.views.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveView(
                                    index,
                                    (currentViewIdx + 1) % project.views.length,
                                  )
                                }
                                className="border border-black bg-black text-white px-2 py-0.5 text-[10px] font-black uppercase"
                              >
                                Switch ↻
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setModalImage({
                                  src: currentView.src,
                                  title: project.title,
                                  badge: currentView.badge,
                                  caption: currentView.caption,
                                })
                              }
                              className="border border-black bg-accent px-2 py-0.5 text-[10px] font-black uppercase"
                            >
                              Zoom 🔍
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit items-center gap-2 border-4 border-black bg-primary px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-black uppercase text-primary-foreground transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
                  >
                    {project.link !== "#"
                      ? "Visit Live Site"
                      : "View Case Study"}
                    <ExternalLink className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                {/* Right Column: Visual Showcase */}
                <div className="hidden md:flex md:w-[56%] lg:w-[58%] md:flex-col md:items-center md:justify-center p-4 lg:p-6 xl:p-8 relative">
                  {/* Subtle decorative dot pattern */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
                        backgroundSize: "40px 40px",
                      }}
                    />
                  </div>

                  {/* Soft amber gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-50/20 to-amber-100/20 pointer-events-none" />

                  {/* View Selector Switcher Pills */}
                  {project.views.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="z-20 mb-3 flex items-center gap-2 border-3 border-black bg-white p-1.5 brutalist-shadow-sm"
                    >
                      <span className="px-2 text-xs font-black uppercase text-muted-foreground">
                        Preview Mode:
                      </span>
                      {project.views.map((v, vIdx) => {
                        const isActive = currentViewIdx === vIdx;
                        return (
                          <button
                            key={vIdx}
                            type="button"
                            onClick={() => setActiveView(index, vIdx)}
                            className={`cursor-pointer border-2 border-black px-3.5 py-1 text-xs font-black uppercase tracking-wider transition-all ${
                              isActive
                                ? "bg-primary text-primary-foreground shadow-[2px_2px_0px_#000]"
                                : "bg-amber-50 text-black hover:bg-amber-200"
                            }`}
                          >
                            {v.shortLabel || v.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {/* Sized Hero Container */}
                  <div className="flex h-full w-full max-w-[820px] lg:max-w-[880px] xl:max-w-[940px] items-center justify-center relative z-10 px-2">
                    <motion.div
                      className="relative w-full"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.92 }
                      }
                      transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                    >
                      {/* Animated decorative floating squares */}
                      <motion.div
                        className="pointer-events-none absolute -left-5 -top-5 h-24 w-24 rotate-12 rounded-xl border-2 border-dashed border-amber-300/40 bg-gradient-to-br from-amber-100/40 to-amber-50/20 backdrop-blur-sm"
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
                        className="pointer-events-none absolute -right-5 bottom-3 h-20 w-20 rotate-[-15deg] rounded-xl border-2 border-dashed border-amber-300/40 bg-gradient-to-br from-amber-50/30 to-amber-50/10 backdrop-blur-sm"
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

                      {/* Main Showcase Image Card - Stable container with smooth shadow expansion on hover */}
                      <div className="relative overflow-hidden rounded-2xl border-4 border-black bg-white p-3 lg:p-4 shadow-[12px_12px_0px_#000] transition-shadow duration-200 hover:shadow-[16px_16px_0px_#000] w-full">
                        {/* Header bar of window */}
                        <div className="mb-2.5 flex items-center justify-between border-b-2 border-black pb-2 px-1">
                          <div className="flex items-center gap-1.5">
                            <span className="h-3 w-3 rounded-full border border-black bg-red-400" />
                            <span className="h-3 w-3 rounded-full border border-black bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full border border-black bg-green-400" />
                            <span className="ml-2 hidden lg:inline text-xs font-bold text-gray-500">
                              {project.subtitle}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="border-2 border-black bg-accent px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider">
                              {currentView.badge}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setModalImage({
                                  src: currentView.src,
                                  title: project.title,
                                  badge: currentView.badge,
                                  caption: currentView.caption,
                                })
                              }
                              className="cursor-pointer inline-flex items-center gap-1 border-2 border-black bg-white hover:bg-primary hover:text-primary-foreground px-2 py-0.5 text-[11px] font-black uppercase transition-colors"
                              title="View Full Size"
                            >
                              <Maximize2 className="h-3 w-3" />
                              <span className="hidden sm:inline">Enlarge</span>
                            </button>
                          </div>
                        </div>

                        {/* Animated Image View Container with large height */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentView.src}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() =>
                              setModalImage({
                                src: currentView.src,
                                title: project.title,
                                badge: currentView.badge,
                                caption: currentView.caption,
                              })
                            }
                            className="group/img relative overflow-hidden rounded-lg border-2 border-black bg-gray-50 flex items-center justify-center min-h-[260px] max-h-[440px] lg:max-h-[480px] xl:max-h-[530px] cursor-zoom-in"
                          >
                            <Image
                              src={currentView.src}
                              alt={currentView.label}
                              className="h-auto w-full max-h-[420px] lg:max-h-[460px] xl:max-h-[510px] object-contain"
                              loading="lazy"
                              width={1600}
                              height={1000}
                            />
                            {/* Hover hint badge */}
                            <div className="pointer-events-none absolute bottom-3 right-3 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
                              <span className="border-2 border-black bg-white/95 px-2.5 py-1 text-[11px] font-black uppercase brutalist-shadow-sm flex items-center gap-1">
                                <Maximize2 className="h-3 w-3" /> Click to
                                Enlarge
                              </span>
                            </div>
                          </motion.div>
                        </AnimatePresence>

                        {/* Footer Caption */}
                        <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                          <p className="text-xs font-bold text-muted-foreground truncate">
                            {currentView.caption}
                          </p>
                          {project.views.length > 1 && (
                            <span className="text-[10px] font-black text-black shrink-0 border border-black bg-muted px-2 py-0.5">
                              {currentViewIdx + 1} of {project.views.length}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-8 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[94vh] max-w-[96vw] border-4 border-black bg-white p-4 brutalist-shadow-lg overflow-hidden flex flex-col cursor-default"
            >
              <div className="mb-3 flex items-center justify-between border-b-2 border-black pb-2">
                <div className="flex items-center gap-2">
                  <span className="border-2 border-black bg-accent px-2.5 py-0.5 text-xs font-black uppercase">
                    {modalImage.badge}
                  </span>
                  <span className="text-sm font-black uppercase">
                    {modalImage.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalImage(null)}
                  className="inline-flex items-center gap-1 border-2 border-black bg-primary px-3 py-1 text-xs font-black uppercase text-primary-foreground hover:bg-black transition-colors"
                >
                  <X className="h-4 w-4" />
                  <span>Close [Esc]</span>
                </button>
              </div>

              <div className="relative overflow-auto max-h-[80vh] flex items-center justify-center bg-gray-100 border-2 border-black rounded-lg p-2">
                <img
                  src={modalImage.src}
                  alt={modalImage.title}
                  className="h-auto w-auto max-h-[78vh] max-w-full object-contain rounded"
                />
              </div>

              <div className="mt-2 text-xs font-bold text-muted-foreground px-1">
                {modalImage.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
