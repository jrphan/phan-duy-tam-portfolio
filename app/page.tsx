import Script from "next/script";
import { HeroSection } from "@/components/hero-section";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { EducationSection } from "@/components/education-section";
import { ContactSection } from "@/components/contact-section";

export default function PortfolioPage() {
  return (
    <>
      <Script id="ld-json-person" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Phan Duy Tam",
          jobTitle: "Software Engineer",
          url: "https://example.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ho Chi Minh City",
            addressCountry: "VN",
          },
          email: "mailto:phanduytam0306.ltp@gmail.com",
          sameAs: [
            "https://github.com",
            "https://linkedin.com",
          ],
        })}
      </Script>

      <main className="min-h-screen">
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </>
  );
}
