import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyUs from "@/components/home/WhyUs";
import Testimonials from "@/components/home/Testimonials";
import InstagramCTA from "@/components/home/InstagramCTA";
import { getFeaturedProducts, getCategories } from "@/lib/products";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <>
      <HeroSection />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <WhyUs />
      <Testimonials />
      <InstagramCTA />
    </>
  );
}
