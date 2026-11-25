import React from 'react'
import { useState, useContext, useEffect } from 'react';
import { Context } from '../../context/context.jsx';
import axiosInstance from '../../utils/axiosInstance.js';
import Loader from '../../components/loader.jsx';
import { toast } from 'react-toastify';

const Enrollments = () => {

  const { auth, currency } = useContext(Context);
  const [enrollments, setEnrollments] = useState([]);
  const [totalStudents, setTotalStudents] = useState({});

  const [loader, setLoader] = useState(false);

  const fetchCourseEnrollments = async (courseId) => {
    try {
      const response = await axiosInstance.get(`/api/v1/educator/course-total-enrollments/${courseId}`);
        if (response.data.success) {
            setTotalStudents(prev => ({
                ...prev,
                [courseId]: response.data.enrollments.length
            }));
        }
    } catch (error) {
        toast.error(error.response?.data?.message);
    }
};

  const fetchEnrollments = async () => {
    try {
      setLoader(true);
      const response = await axiosInstance.get(`/api/v1/educator/all-enrollments`);
      if (response.data.success) {
        const enrollments = response.data.enrollments
        setEnrollments(enrollments);

        for (const enrollment of enrollments){
          await fetchCourseEnrollments(enrollment.courseId._id);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    if (auth.status === 'authenticated' && auth.role === 'educator') {
      fetchEnrollments();
    }
  }, []);

  if (enrollments.length === 0) {
    return (
      <main className="w-full min-h-screen flex justify-center items-center">
        <h2 className='text-3xl font-semibold text-secondary-500'>No enrollments found</h2>
      </main>
    );
  }

  if (loader) {
    return <Loader />
  }

  return (
    <main className='min-h-screen w-full'>
      <div className='px-2 sm:px-4 md:px-6'>
        {/* Header section */}
        <section className='my-5'>
          <h2 className='text-3xl font-semibold text-primary-700'>All Course Enrollments</h2>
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
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Students</th>
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Status</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment, index) => (
                <tr key={index} className='border-b border-primary-300'>
                  <td className='px-6 py-4'><img src={enrollment.courseId.thumbnail} className='w-24 h-16 rounded-md object-cover' alt="course-thumbnail" /></td>
                  <td className='px-6 py-4'>{enrollment.courseId.title}</td>
                  <td className='px-6 py-4'>{enrollment.courseId.category}</td>
                  <td className='px-6 py-4'>{currency} {enrollment.courseId.price}</td>
                  <td className='px-6 py-4'>{totalStudents[enrollment.courseId._id] || 0}</td>
                  <td className='px-6 py-4'>{enrollment.courseId.status ? "Active" : "UnActive"}</td>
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
                <div key={index} className='bg-neutral-200 p-1'>
                  <img src={enrollment.courseId.thumbnail} className='w-full h-40 object-cover rounded-sm' alt="course-thumbnail" />
                  <div className='my-1'>
                    <h2 className='text-xl font-semibold mb-1 text-primary-600 line-clamp-1'>{enrollment.courseId.title}</h2>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Category</h3>
                      <p>{enrollment.courseId.category}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Price</h3>
                      <p>{currency} {enrollment.courseId.price}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Status</h3>
                      <p>{enrollment.courseId.status ? "Active" : "UnActive"}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Students</h3>
                      <p>{totalStudents[enrollment.courseId._id] || 0}</p>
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

export default Enrollments
