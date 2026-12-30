import Hero from '@/components/Home/Hero'
import SavingsCalculator from '@/components/Home/SavingsCalculator'
import ScrollRide from '@/components/Home/ScrollRide'
import React from 'react'
import Products from '@/components/Home/Products'
import ScooterStory from '@/components/Home/ScooterStory'
import Testimonials from '@/components/Home/Testimonials'
import FAQSection from '@/components/Home/FAQSection'
import WhyChooseUs from '@/components/Home/WhyChooseUs'

export default function page() {
  return (
    <>
    <Hero/>
    <Products/>
    <ScrollRide  headerHeight={74} costPerKm={0.12} petrolPrice={105} />
    <SavingsCalculator />
    <WhyChooseUs />
    <ScooterStory />
    <Testimonials />
    <FAQSection />
    </>
  )
}
