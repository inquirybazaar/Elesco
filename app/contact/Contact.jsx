'use client'

import ContactHero from '@/components/Contact/ContactHero'
import OfficeMap from '@/components/Contact/OfficeMap'
import VisitUs from '@/components/Contact/VisitUs'
import React, { useState } from 'react'

export default function Contact() {
  // Shared, so choosing a place in one section also moves the other.
  const [chosen, setChosen] = useState(0)

  return (
    <>
    <ContactHero/>
    <VisitUs chosen={chosen} onChoose={setChosen} />
    <OfficeMap chosen={chosen} onChoose={setChosen} />
    </>
  )
}
