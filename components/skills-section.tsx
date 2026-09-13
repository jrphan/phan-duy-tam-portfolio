"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skills = {
    "Languages & Core": [
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "DOM Manipulation",
    ],
    "Frameworks & Web": [
      "React.js",
      "Next.js (App Router)",
      "Server Components",
      "SSR / ISR",
    ],
    "State & Data Layer": [
      "Redux Toolkit",
      "TanStack Query",
      "GraphQL",
      "Zustand / Context API",
    ],
    "Architecture & Tools": [
      "Monorepo (Turborepo)",
      "Vite",
      "Docker",
      "WebSockets / REST",
    ],
    "UI Engineering": [
      "Tailwind CSS",
      "Shadcn/ui",
      "Ant Design",
      "Styled-Components",
    ],
    "Performance & Quality": [
      "Core Web Vitals",
      "Code Splitting",
      "Lazy Loading",
      "Jest / ESLint",
    ],
  };

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-secondary px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2
              id="skills-heading"
              className="text-4xl font-black uppercase tracking-tighter md:text-5xl"
            >
              Technical Skills
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="border-4 border-black bg-white p-6 brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <h3 className="mb-4 text-xl font-black uppercase">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="border-2 border-black bg-muted px-3 py-1 text-sm font-bold uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
