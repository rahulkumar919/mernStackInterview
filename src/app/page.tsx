import HeroSection from "@/components/home/HeroSection";
import AnimatedFeatures from "@/components/home/AnimatedFeatures";
import TopicsGrid from "@/components/home/TopicsGrid";
import RoadmapSection from "@/components/home/RoadmapSection";
import InterviewCountdown from "@/components/home/InterviewCountdown";
import FeaturedQuestions from "@/components/home/FeaturedQuestions";
import RevisionProgress from "@/components/home/RevisionProgress";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AnimatedFeatures />
      <InterviewCountdown />
      <TopicsGrid />
      <RoadmapSection />
      <FeaturedQuestions />
      <RevisionProgress />
      <TestimonialsSection />
    </>
  );
}
