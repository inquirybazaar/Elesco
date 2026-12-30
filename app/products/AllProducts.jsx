import { Archivo } from 'next/font/google'
import Catalogue from '@/components/Products/Catalogue'
import HelpChoose from '@/components/Products/HelpChoose'
import Recommended from '@/components/Products/Recommended'
import React from 'react'

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' })

export default function AllProducts() {
  return (
    <div className={`${archivo.className} leading-normal`}>
    <Catalogue/>
    <Recommended/>
    <HelpChoose/>
    </div>
  )
}
