import React from 'react'
import { useState, useContext, useEffect } from 'react';
import { Context } from '../context/context.jsx';
// import { toast } from 'react-toastify';
// import axiosInstance from '../utils/axiosInstance.js';
// import Loader from '../components/loader.jsx';
import { Link } from 'react-router-dom';

const MyEnrollments = () => {

  const { auth, currency, enrollments, setEnrollments } = useContext(Context);

  // const [loader, setLoader] = useState(false);
  // const [loadingMessage, setLoadingMessage] = useState('');

  // const id = enrollments.map((enrollment) => enrollment.courseId);

  if (enrollments.length === 0) {
    return (
      <main className="w-full min-h-screen flex justify-center items-center">
        <h2 className='text-3xl font-semibold text-secondary-500'>No enrollments found</h2>
      </main>
    );
  }

  // if (loader) {
  //   return <Loader message={loadingMessage} />
  // }

  return (
    <main className='max-w-6xl mx-auto mt-15'>
      <div className='px-2 sm:px-4 md:px-6 py-5'>
        {/* Header section */}
        <section className='my-5'>
          <h2 className='text-3xl font-semibold text-primary-700'>All Enrollments</h2>
          <p className='text-primary-400'>Manage and Monitor the performance of your publish courses.</p>
        </section>

        {/* Course above xl screen */}
        <section className='hidden lg:block p-2 rounded-2xl bg-neutral-50 border border-primary-200'>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-primary-400 bg-primary-100 py-2'>
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Thumbnail</th>  
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Title</th>
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Category</th>
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Price</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment, index) => (
                <tr key={index} className='border-b border-primary-300 hover:bg-primary-50 transition-all duration-200 cursor-pointer'>
                  <Link to={`/enrollment-detail/${enrollment.courseId._id}`}>
                    <td className='px-6 py-4'><img src={enrollment.courseId.thumbnail} className='w-24 h-16 rounded-md object-cover' alt="course-thumbnail" /></td>
                  </Link>
                  <td className='px-6 py-4'>{enrollment.courseId.title}</td>
                  <td className='px-6 py-4'>{enrollment.courseId.category}</td>
                  <td className='px-6 py-4'>{currency}{enrollment.courseId.price}</td>
                </tr>
              ))
              }
            </tbody>
          </table>
        </section>

        {/* Courses for mobile screen */}
        <section className='lg:hidden'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {
              enrollments.map((enrollment, index) => (
                <div key={index} className='bg-primary-100 p-1'>
                  <Link to={`/enrollment-detail/${enrollment.courseId._id}`}>
                    <img src={enrollment.courseId.thumbnail} className='w-full h-40 object-cover rounded-sm hover:overlay hover:opacity-80 transition-all duration-200 cursor-pointer' alt="course-thumbnail" />
                  </Link>
                  <div className='px-5 py-2'>
                    <h2 className='text-xl font-semibold mb-1 line-clamp-1'>{enrollment.courseId.title}</h2>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Category</h3>
                      <p>{enrollment.courseId.category}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Price</h3>
                      <p>{currency}{enrollment.courseId.price}</p>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </section>
      </div>
    </main>
  )
}

export default MyEnrollments
