import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import CollectionsSection from '@/components/home/CollectionsSection';
import { FeaturesStrip, FeaturedProductsSection } from '@/components/home/FeaturedSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <CollectionsSection />
      <FeaturesStrip />
      <FeaturedProductsSection />
    </>
  );
}
