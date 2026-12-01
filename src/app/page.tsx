import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedGallerySection } from "@/components/sections/FeaturedGallerySection";
import { FilmsSection } from "@/components/sections/FilmsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstagramStripSection } from "@/components/sections/InstagramStripSection";
import { LoveStoriesShowcase } from "@/components/sections/LoveStoriesShowcase";
import { MarqueeAndStats } from "@/components/sections/MarqueeAndStats";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ProcessAndAboutSection } from "@/components/sections/ProcessAndAboutSection";
import { StoryCollageSection } from "@/components/sections/StoryCollageSection";
import { TestimonialsAndFaqSection } from "@/components/sections/TestimonialsAndFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeAndStats />
      <StoryCollageSection />
      <FeaturedGallerySection />
      <FilmsSection />
      <LoveStoriesShowcase />
      <PackagesSection />
      <ProcessAndAboutSection />
      <TestimonialsAndFaqSection />
      <ContactSection />
      <InstagramStripSection />
    </>
  );
}
