import { HeroSection } from "@/features/landing/components/HeroSection";
import { IntroSection } from "@/features/landing/components/IntroSection";
import { FeaturesSection } from "@/features/landing/components/FeaturesSection";
import { WhySection } from "@/features/landing/components/WhySection";
import { TestimonialsSection } from "@/features/landing/components/TestimonialsSection";
import { CTASection } from "@/features/landing/components/CTASection";

/**
 * Composes landing sections — swap or reorder without touching the route.
 */
export function LandingPage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturesSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
