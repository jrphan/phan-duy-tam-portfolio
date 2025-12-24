"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section
      ref={ref}
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-secondary px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-yellow-500 p-4 brutalist-shadow-lg">
            <h2
              id="education-heading"
              className="text-4xl font-black uppercase tracking-tighter md:text-5xl"
            >
              Education
            </h2>
          </div>

          <div className="border-4 border-black bg-white brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
            <div className="border-b-4 border-black bg-yellow-500 p-6">
              <h3 className="text-2xl font-black uppercase">
                B.Eng. Information Technology
              </h3>
            </div>
            <div className="p-6">
              <p className="text-lg font-bold">Ton Duc Thang University</p>
              <div className="mt-2 flex flex-wrap gap-2 text-sm font-bold">
                <span>Ho Chi Minh City</span>
                <span>•</span>
                <span>2019 – 2023</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
