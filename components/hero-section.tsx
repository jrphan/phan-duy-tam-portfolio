"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight, Code2 } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen w-full px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-block border-4 border-black bg-yellow-500 p-4 brutalist-shadow-lg">
              <h1
                id="hero-heading"
                className="text-4xl font-black uppercase tracking-tighter md:text-5xl lg:text-6xl"
              >
                PHAN DUY TAM
              </h1>
            </div>
            <div className="inline-block border-4 border-black bg-white p-3 brutalist-shadow">
              <p className="text-2xl font-black uppercase md:text-3xl">
                Software Engineer
              </p>
            </div>
          </div>

          <div className="max-w-3xl border-4 border-black bg-white p-8 brutalist-shadow">
            <p className="text-lg font-bold leading-relaxed">
              Product-focused engineer specializing in React ecosystem.
              Architecting scalable solutions and delivering high-quality
              products with performance optimization at the core.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 border-3 border-black bg-white px-4 py-2 brutalist-shadow-sm">
              <MapPin className="h-4 w-4" />
              <span className="font-bold text-sm">HCM, Vietnam</span>
            </div>
            <div className="flex items-center gap-2 border-3 border-black bg-white px-4 py-2 brutalist-shadow-sm">
              <Phone className="h-4 w-4" />
              <span className="font-bold text-sm">(+84) 399 638 299</span>
            </div>
            <div className="flex items-center gap-2 border-3 border-black bg-white px-4 py-2 brutalist-shadow-sm">
              <Mail className="h-4 w-4" />
              <span className="font-bold text-sm">
                phanduytam0306.ltp@gmail.com
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="group flex items-center gap-2 border-4 border-black bg-primary px-8 py-4 font-black uppercase text-primary-foreground transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
            >
              Get in Touch
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#experience"
              className="flex items-center gap-2 border-4 border-black bg-white px-8 py-4 font-black uppercase transition-all hover:translate-x-1 hover:translate-y-1 brutalist-shadow hover:shadow-none"
            >
              View Work
            </a>
          </div>
        </motion.div>

        {/* Right Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden lg:flex relative h-[600px] items-center justify-center"
        >
          {/* Main Card Container */}
          <div className="relative">
            {/* Background Decorative Squares */}
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -top-8 -right-8 h-32 w-32 border-4 border-black bg-yellow-500 brutalist-shadow"
            />
            <motion.div
              animate={{ rotate: [0, -5, 0] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -bottom-8 -left-8 h-24 w-24 border-4 border-black bg-white brutalist-shadow"
            />

            {/* Main Profile Card */}
            <div className="relative border-4 border-black bg-white p-8 brutalist-shadow-lg">
              <div className="space-y-6">
                {/* Code Icon */}
                <div className="flex justify-center">
                  <div className="border-4 border-black bg-yellow-500 p-6 brutalist-shadow">
                    <Code2 className="h-20 w-20" />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-3 border-black bg-white p-4 text-center brutalist-shadow-sm">
                    <div className="text-3xl font-black">4+</div>
                    <div className="text-xs font-bold uppercase">Years Exp</div>
                  </div>
                  <div className="border-3 border-black bg-white p-4 text-center brutalist-shadow-sm">
                    <div className="text-3xl font-black">20+</div>
                    <div className="text-xs font-bold uppercase">Projects</div>
                  </div>
                  <div className="border-3 border-black bg-yellow-500 p-4 text-center brutalist-shadow-sm">
                    <div className="text-3xl font-black">React</div>
                    <div className="text-xs font-bold uppercase">
                      Specialist
                    </div>
                  </div>
                  <div className="border-3 border-black bg-yellow-500 p-4 text-center brutalist-shadow-sm">
                    <div className="text-3xl font-black">Next.js</div>
                    <div className="text-xs font-bold uppercase">Expert</div>
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 justify-center pt-4">
                  {["TS", "JS", "CSS", "SSR"].map((tech, i) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="border-2 border-black bg-white px-3 py-1 text-xs font-black brutalist-shadow-sm"
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Label */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -right-6 border-3 border-black bg-yellow-500 px-4 py-2 brutalist-shadow rotate-3"
            >
              <span className="text-xs font-black uppercase">
                Building the Future
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
