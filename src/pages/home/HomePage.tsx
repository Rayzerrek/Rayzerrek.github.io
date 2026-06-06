import { HeroSection } from "@/pages/home/HeroSection";
import { IntroStatement } from "@/pages/home/IntroStatement";
import { PrinciplesSection } from "@/pages/home/PrinciplesSection";
import { ProjectsPreview } from "@/pages/home/ProjectsPreview";
import { StackSection } from "@/pages/home/StackSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroStatement />
      <ProjectsPreview />
      <StackSection />
      <PrinciplesSection />
    </>
  );
}
