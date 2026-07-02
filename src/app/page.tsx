import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import {
  HeroSection,
  FeaturedDestinations,
  FeaturedTours,
  TourCategories,
  Testimonials,
  CTASection,
} from '@/components/home'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedDestinations />
        <FeaturedTours />
        <TourCategories />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
