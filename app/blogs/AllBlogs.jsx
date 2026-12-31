import BlogList from '@/components/Blogs/BlogList'
import AskQuestion from '@/components/Blogs/AskQuestion'
import React from 'react'

export default function AllBlogs() {
  return (
    <div className="leading-normal">
    <BlogList/>
    <AskQuestion/>
    </div>
  )
}
