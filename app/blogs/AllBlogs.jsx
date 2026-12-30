import { Archivo } from 'next/font/google'
import BlogList from '@/components/Blogs/BlogList'
import AskQuestion from '@/components/Blogs/AskQuestion'
import React from 'react'

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' })

export default function AllBlogs() {
  return (
    <div className={`${archivo.className} leading-normal`}>
    <BlogList/>
    <AskQuestion/>
    </div>
  )
}
