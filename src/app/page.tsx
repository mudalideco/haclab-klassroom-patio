import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { BBQMenuSection } from '@/components/sections/BBQMenuSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { CarWashSection } from '@/components/sections/CarWashSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { CTASection } from '@/components/sections/CTASection';
import { DrinkMenuSection } from '@/components/sections/DrinkMenuSection';
import { PromotionsSection } from '@/components/sections/PromotionsSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />          {/* 1 */}
        <StatsSection />         {/* 2 */}
        <AboutSection />         {/* 3 */}
        <ServicesSection />      {/* 4 */}
        <FeaturesSection />      {/* 5 */}
        <BBQMenuSection />       {/* 6 */}
        <DrinkMenuSection />     {/* 7 */}
        <EventsSection />        {/* 8 */}
        <TestimonialsSection />  {/* 9 */}
        <PromotionsSection />    {/* 10 */}
        <GallerySection />       {/* 11 */}
        <CarWashSection />       {/* 12 */}
        <LocationSection />      {/* 13 */}
        <CTASection />           {/* 14 */}
      </main>
      <Footer />                 {/* 15 */}
    </>
  );
}
