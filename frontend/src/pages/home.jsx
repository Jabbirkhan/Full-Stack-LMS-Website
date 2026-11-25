import React from 'react'
import HeroSection from '../components/home/heroSection'
import CategoriesSection from '../components/home/categoriesSection'
import FeaturedCourses from '../components/home/featuredCourses'
import StatsSection from '../components/home/statsSection'
import Testimonials from '../components/home/testimonials'

const Home = () => {
  return (
    <div className='mt-15 bg-neutral-50'>
      <HeroSection />
      <CategoriesSection />
      <FeaturedCourses />
      <StatsSection />
      <Testimonials />
    </div>
  )
}

export default Home
