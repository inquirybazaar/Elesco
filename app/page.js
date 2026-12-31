import Hero from '@/components/Home/Hero'
import SavingsCalculator from '@/components/Home/SavingsCalculator'
import ScrollRide from '@/components/Home/ScrollRide'
import React, { Suspense } from 'react'
import Products from '@/components/Home/Products'
import ScooterStory from '@/components/Home/ScooterStory'
import Testimonials from '@/components/Home/Testimonials'
import FAQSection from '@/components/Home/FAQSection'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import RideUpgrade from '@/components/Home/RideUpgrade'
import ElescoShowcase from '@/components/Home/ElescoShowcase'
import Hero2 from '@/components/Home/Hero2'
import Marquee from '@/components/Home/Marquee'
import ScrollRefresh from '@/components/Layout/ScrollRefresh'

export default function page() {
  return (
    <>
    <Hero2/>
    <Marquee />
    {/* Swiper reads the clock while it renders, so the slider has to load behind a fallback. */}
    <Suspense fallback={<div className="min-h-[1050px] bg-[#171717]" />}>
      <Products/>
    </Suspense>
    <ScrollRide  headerHeight={74} costPerKm={0.12} petrolPrice={105} />
    <SavingsCalculator />
    <RideUpgrade />
    <WhyChooseUs />
    <ScooterStory />
    <ElescoShowcase />
    <Testimonials />
    <FAQSection />
    <ScrollRefresh />
    </>
  )
}
