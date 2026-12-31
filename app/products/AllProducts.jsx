import Catalogue from '@/components/Products/Catalogue'
import HelpChoose from '@/components/Products/HelpChoose'
import Recommended from '@/components/Products/Recommended'
import React from 'react'

export default function AllProducts() {
  return (
    <div className="leading-normal">
    <Catalogue/>
    <Recommended/>
    <HelpChoose/>
    </div>
  )
}
