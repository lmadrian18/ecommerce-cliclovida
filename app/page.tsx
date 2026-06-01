import Hero from "@/components/home/Hero";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import CategoriesSection from "@/components/home/CategoriesSection";
import TallerPromo from "@/components/home/TallerPromo";
import Testimonials from "@/components/home/Testimonials";
import NewsletterBanner from "@/components/home/NewsletterBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCarousel />
      <CategoriesSection />
      <TallerPromo />
      <Testimonials />
      <NewsletterBanner />
    </>
  );
}
