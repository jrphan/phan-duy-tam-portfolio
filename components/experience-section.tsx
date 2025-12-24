"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      role: "Software Engineer",
      company: "Base Business Solutions",
      location: "Ho Chi Minh City",
      period: "Jun 2023 – Present",
      color: "bg-accent",
      projects: [
        {
          title: "Enterprise CRM Platform (uCRM)",
          highlights: [
            "Architected migration to Monorepo (Turborepo)",
            "Developed JSON-driven Dynamic Form Engine",
            "Optimized data fetching with caching strategies",
          ],
        },
        {
          title: "Eximbank Portal",
          highlights: [
            "Delivered banking portal using Next.js App Router with SSR",
            "Ensured SEO optimization and instant load times",
          ],
        },
        {
          title: "Vietinbank Portal",
          highlights: [
            "Built customer-facing portal for news & tickets",
            "Optimized ticket lookup for secure retrieval",
          ],
        },
      ],
    },
    {
      role: "Software Engineer",
      company: "Hailinh.com.vn",
      location: "Remote",
      period: "Jun 2025 – Sep 2025",
      color: "bg-white",
      highlights: [
        "Built e-commerce platform handling 10,000+ SKUs",
        "Architected MongoDB + Prisma ORM with sub-second query",
        "Leveraged Next.js ISR for zero downtime",
      ],
    },
    {
      role: "Frontend Developer",
      company: "TGL Solutions",
      location: "Ho Chi Minh City",
      period: "Feb 2022 – May 2023",
      color: "bg-white",
      highlights: [
        "Developed Employee Management System with React & GraphQL",
        "Built Livestreaming Module with low-latency video",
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

