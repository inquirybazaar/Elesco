import { Archivo } from 'next/font/google'
import AboutHero from '@/components/About/AboutHero'
import AboutIntro from '@/components/About/AboutIntro'
import AboutStart from '@/components/About/AboutStart'
import AboutUnique from '@/components/About/AboutUnique'
import React from 'react'

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' })

export default function About() {
  return (
    <div className={`${archivo.className} leading-normal`}>
    <AboutHero/>
    <AboutIntro/>
    <AboutUnique/>
    <AboutStart/>
    </div>
  )
}
