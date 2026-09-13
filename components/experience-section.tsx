"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      role: "Frontend Engineer / Core Contributor",
      company: "MoAdata Vietnam",
      location: "Ho Chi Minh City, Vietnam",
      period: "Feb 2026 – Aug 2026",
      color: "bg-accent",
      projects: [
        {
          title: "MOAlifeplus Admin & GPGA Mall Storefront",
          highlights: [
            "Spearheaded frontend architecture for an international Korean E-commerce ecosystem, delivering both the customer-facing Storefront (GPGA Mall) and comprehensive Admin/Backoffice (MOAlifeplus).",
            "Re-engineered and fully customized the Saleor Admin dashboard using React.js and TypeScript, streamlining order fulfillment, merchant settlement, and back-office management.",
            "Architected a high-converting, mobile-first Storefront leveraging Next.js (App Router, SSR/ISR), drastically improving page load times and achieving top Core Web Vitals.",
            "Integrated payment gateways and automated back-office workflows, ensuring high data consistency, error resilience, and smooth merchant operations.",
          ],
        },
      ],
    },
    {
      role: "Software Engineer (Key Contributor)",
      company: "Base Business Solutions",
      location: "Ho Chi Minh City, Vietnam",
      period: "Jun 2023 – Feb 2026",
      color: "bg-white",
      projects: [
        {
          title: "Enterprise CRM Platform (uCRM) - V3 Legacy & V4 Migration",
          highlights: [
            "Architected and spearheaded migration to modern Monorepo (Turborepo), centralizing shared UI libraries to eliminate code duplication across modules.",
            "Developed JSON-driven Dynamic Form Engine, empowering enterprise clients to configure custom fields and runtime validation logic (50% faster feature delivery).",
            "Refactored legacy CRM data-fetching layer with structured caching strategies, eliminating redundant API calls and reducing peak traffic backend load.",
          ],
        },
        {
          title: "Eximbank Portal (dvkh.eximbank.com.vn) & Vietinbank Portal (contact.vietinbank.vn)",
          highlights: [
            "Delivered high-security banking portal using Next.js (App Router, SSR) ensuring instant initial load and optimal SEO performance.",
            "Developed customer-facing support ticket tracking and feedback submission systems with robust data security.",
          ],
        },
      ],
    },
    {
      role: "Software Engineer (Contract)",
      company: "Hailinh.com.vn (Construction E-commerce)",
      location: "Remote",
      period: "Jun 2025 – Sep 2025",
      color: "bg-white",
      highlights: [
        "End-to-End Product Ownership: Designed, built, and deployed an e-commerce platform managing 10,000+ SKUs.",
        "Achieved verified 94+ Google PageSpeed Insights score (94 Perf, 97 A11y, 100 Best Practices, 100 SEO, 0.6s LCP) via next-gen WebP formats, dynamic imports, and Next.js ISR.",
        "Architected scalable MongoDB schemas via Prisma ORM, enabling fast faceted filtering with sub-second response times.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "TGL Solutions",
      location: "Ho Chi Minh City, Vietnam",
      period: "Feb 2022 – May 2023",
      color: "bg-white",
      highlights: [
        "Developed an Employee Management System using React.js and GraphQL, integrating WebSockets for real-time calculation and alert systems.",
        "Built an interactive livestreaming interface with third-party streaming integration, supporting low-latency playback and live chat.",
      ],
    },
  ];

  return (
    <section
      ref={ref}
      id="experience"
      className="relative px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-5xl">
              Work Experience
            </h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={
                  isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }
                }
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className="border-4 border-black bg-white brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <div className={`border-b-4 border-black ${exp.color} p-6`}>
                  <h3 className="text-2xl font-black uppercase">{exp.role}</h3>
                  <p className="mt-2 text-lg font-bold">{exp.company}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-sm font-bold">
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="p-6">
                  {exp.projects ? (
                    <div className="space-y-6">
                      {exp.projects.map((project, pIdx) => (
                        <div key={pIdx}>
                          <h4 className="mb-3 font-black uppercase">
                            {project.title}
                          </h4>
                          <ul className="space-y-2">
                            {project.highlights.map((highlight, hIdx) => (
                              <li key={hIdx} className="flex gap-3 font-medium">
                                <span className="mt-2 h-2 w-2 flex-shrink-0 bg-black" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {exp.highlights?.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex gap-3 font-medium">
                          <span className="mt-2 h-2 w-2 flex-shrink-0 bg-black" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
