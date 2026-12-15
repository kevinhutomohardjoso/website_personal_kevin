import { IntroOverlay } from "@/components/motion/IntroOverlay";
import { ParallaxBackdrop } from "@/components/motion/ParallaxBackdrop";
import { BackToTop } from "@/components/motion/BackToTop";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationSection } from "@/components/sections/CertificationSection";
import { ToolsSection } from "@/components/sections/ToolsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function HomePage() {
  return (
    <>
      <IntroOverlay />
      {/* Layered Editorial Background with subtle parallax */}
      <ParallaxBackdrop />
      <div className="min-h-screen flex flex-col relative z-10">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ExperienceTimeline />
          <ProjectsSection />
          <SkillsSection />
          <section
            id="pendidikan"
            aria-labelledby="edu-cert-heading"
            className="border-b border-[var(--color-border)]"
          >
            <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-12 sm:py-16 space-y-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2
                  id="edu-cert-heading"
                  className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
                >
                  <span className="text-[var(--color-primary)] mr-2.5">05 /</span>
                  Pendidikan &amp; Sertifikasi
                </h2>
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  Kualifikasi
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <EducationSection />
                <CertificationSection />
              </div>
            </div>
          </section>
          <ToolsSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
      <BackToTop />
    </>
  );
}
