import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from "../assets/assets.js";

const PreLogin = () => {
  return (
    <div className='w-full min-h-screen bg-gray-100'>
      <div className='text-center'>
        <h3 className='text-primary-600 pt-5 text-2xl font-semibold'>CourseHub</h3>
        <h1 className='text-4xl font-bold pb-1'>How would you like to start?</h1>
        <p className='text-lg font-stretch-50% pb-5'>Choose the role that best fits your goals on CourseHub</p>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-10 py-10 px-2 sm:px-4 md:px-20 lg:px-40'>
        {/* left side */}
        <div className='w-full flex flex-col items-center bg-white rounded-md p-5'>
          <img src={assets.preLoginImage1} className='w-full rounded-md object-cover h-80' alt="pre-login-image1" />
          <div className='py-2'>
            <h2 className='text-3xl font-semibold text-center pb-1.5'>Student</h2>
            <p className='text-center'>
              Unlock your potential. Joins thousands of learners mastering new skills every day
              with professional-grade content.
            </p>
          </div>
          <Link to='/student-login' className='w-full text-center text-lg mt-4 border-2 border-primary-600 text-primary-600 hover:text-white hover:bg-primary-700 px-4 py-2 rounded-md transition-all duration-200 cursor-pointer'>
            Continue as student
          </Link>
        </div>

        {/* right side */}
        <div className='w-full flex flex-col items-center bg-white rounded-md p-5'>
          <img src={assets.preLoginImage2} className='w-full rounded-md object-cover h-80' alt="pre-login-image1" />
          <div className='py-2'>
            <h2 className='text-3xl font-semibold text-center pb-1.5'>Educator</h2>
            <p className='text-center'>
              Empower others. Share your expertise and build a thrieving community of students while growing
              your professional brand.
            </p>
          </div>
          <Link to='/educator-login' className='w-full text-center text-lg mt-4 border-2 border-primary-600 text-primary-600 hover:text-white hover:bg-primary-700 px-4 py-2 rounded-md transition-all duration-200 cursor-pointer'>
            Continue as educator
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PreLogin
