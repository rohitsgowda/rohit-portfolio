import { AmbientBackground } from "@/components/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceAndEducationSection } from "@/components/ExperienceAndEducationSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceAndEducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}
