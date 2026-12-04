import CtaBand from "@/components/home/CtaBand";
import FeaturedTuitions from "@/components/home/FeaturedTuitions";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import PricingSection from "@/components/home/PricingSection";
import StatsAndTestimonials from "@/components/home/StatsAndTestimonials";
import SubjectMarquee from "@/components/home/SubjectMarquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SubjectMarquee />
      <FeaturedTuitions />
      <HowItWorks />
      <PricingSection />
      <StatsAndTestimonials />
      <CtaBand />
    </>
  );
}
