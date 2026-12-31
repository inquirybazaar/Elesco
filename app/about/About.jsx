import AboutHero from '@/components/About/AboutHero'
import AboutIntro from '@/components/About/AboutIntro'
import AboutStart from '@/components/About/AboutStart'
import AboutUnique from '@/components/About/AboutUnique'
import React from 'react'

export default function About() {
  return (
    <div className="leading-normal">
    <AboutHero/>
    <AboutIntro/>
    <AboutUnique/>
    <AboutStart/>
    </div>
  )
}
