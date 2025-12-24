"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { Mail, MapPin, Phone, Github, Linkedin, ArrowRight, ExternalLink, Code2 } from "lucide-react"

function HeroSection() {
  return (
    <section className="relative min-h-screen w-full px-6 py-24 md:px-12 lg:px-24">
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
              <h1 className="text-4xl font-black uppercase tracking-tighter md:text-5xl lg:text-6xl">PHAN DUY TAM</h1>
            </div>
            <div className="inline-block border-4 border-black bg-white p-3 brutalist-shadow">
              <p className="text-2xl font-black uppercase md:text-3xl">Software Engineer</p>
            </div>
          </div>

          <div className="max-w-3xl border-4 border-black bg-white p-8 brutalist-shadow">
            <p className="text-lg font-bold leading-relaxed">
              Product-focused engineer specializing in React ecosystem. Architecting scalable solutions and delivering
              high-quality products with performance optimization at the core.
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
              <span className="font-bold text-sm">phanduytam0306.ltp@gmail.com</span>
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
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 h-32 w-32 border-4 border-black bg-yellow-500 brutalist-shadow"
            />
            <motion.div
              animate={{ rotate: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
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
                    <div className="text-xs font-bold uppercase">Specialist</div>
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
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 border-3 border-black bg-yellow-500 px-4 py-2 brutalist-shadow rotate-3"
            >
              <span className="text-xs font-black uppercase">Building the Future</span>
            </motion.div>
          </div>
        </motion.div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}

function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const skills = {
    "Languages & Core": ["TypeScript", "JavaScript", "HTML5", "CSS3"],
    Frameworks: ["React.js", "Next.js", "App Router", "Server Components"],
    "State Management": ["Redux Toolkit", "TanStack Query", "Context API", "Zustand"],
    Architecture: ["Monorepo", "Turborepo", "Vite", "Docker"],
    "UI Engineering": ["Tailwind CSS", "Shadcn/ui", "Ant Design", "Styled-Components"],
    Performance: ["Core Web Vitals", "Lazy Loading", "Code Splitting", "Image Optimization"],
  }

  return (
    <section ref={ref} className="relative bg-secondary px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-5xl">Technical Skills</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="border-4 border-black bg-white p-6 brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <h3 className="mb-4 text-xl font-black uppercase">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="border-2 border-black bg-muted px-3 py-1 text-sm font-bold uppercase">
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
  )
}

function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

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
  ]

  return (
    <section ref={ref} id="experience" className="relative px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-5xl">Work Experience</h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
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
                          <h4 className="mb-3 font-black uppercase">{project.title}</h4>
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
  )
}

function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="relative bg-secondary px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-16 inline-block border-4 border-black bg-yellow-500 p-4 brutalist-shadow-lg">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-5xl">Education</h2>
          </div>

          <div className="border-4 border-black bg-white brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
            <div className="border-b-4 border-black bg-yellow-500 p-6">
              <h3 className="text-2xl font-black uppercase">B.Eng. Information Technology</h3>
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
  )
}

function ContactSection() {
  return (
    <section id="contact" className="relative px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-12 inline-block border-4 border-black bg-accent p-4 brutalist-shadow-lg">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-5xl">Let&apos;s Connect</h2>
          </div>

          <div className="mb-12 border-4 border-black bg-white p-8 brutalist-shadow">
            <p className="text-lg font-bold leading-relaxed">
              Interested in working together or discussing technical architecture? Feel free to reach out.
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
  )
}

function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  const projects = [
    {
      category: "ENTERPRISE PLATFORM",
      year: "2024",
      title: "ENTERPRISE CRM PLATFORM",
      subtitle: "uCRM V4",
      description:
        "Architected and spearheaded migration to modern Monorepo architecture using Turborepo. Developed JSON-driven Dynamic Form Engine enabling runtime field configuration. Reduced feature delivery time by 50%.",
      tech: ["Next.js", "TypeScript", "Turborepo", "React Query", "Tailwind CSS"],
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
  ]

  useEffect(() => {
    const container = containerRef.current
    const scrollContainer = scrollContainerRef.current
    if (!container || !scrollContainer) return

    let targetScrollLeft = 0
    let currentScrollLeft = 0
    let animationFrameId: number

    const smoothScroll = () => {
      currentScrollLeft += (targetScrollLeft - currentScrollLeft) * 0.1
      scrollContainer.scrollLeft = currentScrollLeft

      if (Math.abs(targetScrollLeft - currentScrollLeft) > 0.5) {
        animationFrameId = requestAnimationFrame(smoothScroll)
      }
    }

    const handleScroll = () => {
      const rect = container.getBoundingClientRect()
      const scrollHeight = scrollContainer.scrollWidth - scrollContainer.clientWidth

      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress = Math.abs(rect.top) / (rect.height - window.innerHeight)
        const clampedProgress = Math.max(0, Math.min(1, progress))

        targetScrollLeft = scrollHeight * clampedProgress

        cancelAnimationFrame(animationFrameId)
        animationFrameId = requestAnimationFrame(smoothScroll)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-secondary">
        <div
          ref={scrollContainerRef}
          className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth scrollbar-hide"
          style={{
            scrollSnapType: "x mandatory",
            scrollSnapStop: "always",
            scrollBehavior: "smooth",
          }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex h-screen w-screen flex-shrink-0 snap-center border-4 border-black bg-white brutalist-shadow"
              style={{
                scrollSnapAlign: "center",
                scrollSnapStop: "always",
              }}
            >
              <div className="flex w-full flex-col justify-between p-8 md:w-1/2 md:p-16 lg:p-24">
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="border-3 border-black bg-primary px-4 py-2">
                      <span className="text-sm font-black uppercase text-primary-foreground">{project.category}</span>
                    </div>
                    <span className="text-base font-black">// {project.year}</span>
                  </div>

                  <h3 className="mb-3 text-4xl font-black uppercase leading-tight md:text-6xl lg:text-7xl">
                    {project.title}
                  </h3>
                  <p className="mb-8 text-xl font-bold text-muted-foreground md:text-2xl">{project.subtitle}</p>

                  <p className="mb-10 text-lg font-medium leading-relaxed md:text-xl">{project.description}</p>

                  <div className="mb-10 flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span key={tech} className="border-2 border-black bg-accent px-4 py-2 text-base font-bold">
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
    </section>
  )
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
  )
}
