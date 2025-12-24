"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-12 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2
              id="contact-heading"
              className="text-4xl font-black uppercase tracking-tighter md:text-5xl"
            >
              Let&apos;s Connect
            </h2>
          </div>

          <div className="mb-12 border-4 border-black bg-white p-8 brutalist-shadow">
            <p className="text-lg font-bold leading-relaxed">
              Interested in working together or discussing technical
              architecture? Feel free to reach out.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:phanduytam0306.ltp@gmail.com"
              className="flex items-center gap-2 border-4 border-black bg-primary px-6 py-3 font-black uppercase text-primary-foreground transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
            >
              <Mail className="h-5 w-5" />
              <span>Email</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-4 border-black bg-white px-6 py-3 font-black uppercase transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
            >
              <Github className="h-5 w-5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-4 border-black bg-white px-6 py-3 font-black uppercase transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
            >
              <Linkedin className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
