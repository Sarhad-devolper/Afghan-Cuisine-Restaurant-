import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { FeaturedSection } from '@/components/featured-section';
import { ReviewsSection } from '@/components/reviews-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedSection />
      <ReviewsSection />
    </>
  );
}
