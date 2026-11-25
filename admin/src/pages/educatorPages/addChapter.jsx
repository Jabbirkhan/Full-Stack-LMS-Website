import React, { useContext, useState } from 'react'
// import { courses } from '../../assets/assets.js'
import { Context } from '../../context/context.jsx';
import axiosInstance from '../../utils/axiosInstance.js';
import { toast } from 'react-toastify';
import Loader from '../../components/loader.jsx';

const AddChapter = () => {

  const { auth, navigate, educatorAllCourses } = useContext(Context);
  const courses = educatorAllCourses;

  const [title, setTitle] = useState('');

  const [courseTitle, setCourseTitle] = useState('');

  const [loader, setLoader] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (auth.status !== 'authenticated' || auth.role !== 'educator') {
        return navigate('/educator-login');
      }

      const course = courses.find((course) => course.title === courseTitle); // get course
      if(!course){
        return toast.warn('Please select a course');
      }
      const id = course._id

      setLoader(true);
      const response = await axiosInstance.post(`/api/v1/educator/add-chapter/${id}`, { title });
      if (response.data.success) {
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  if(loader){
    return <Loader />
  }

  return (
    <main className='w-full min-h-screen p-2 sm:p-4 md:p-6 bg-white'>
      <h2 className='text-3xl font-semibold text-primary-700 mb-5'>Create New Chapter</h2>
      <form onSubmit={onSubmitHandler} className='bg-gray-50 p-4 rounded-2xl'>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Select Course</label>
          <select onChange={(e)=>setCourseTitle(e.target.value)} value={courseTitle} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
            <option value="">Select Course</option>
            {courses.map((course, index) => (
              <option key={course._id}>{course.title}</option>
            ))}
          </select>
        </div>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Chapter Title</label>
          <input onChange={(e)=>setTitle(e.target.value)} value={title} type="text" className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Write your chapter title...' required />
        </div>

        <button type='submit' className='mt-5 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-800 transition-all duration-200 cursor-pointer'>Add Chapter</button>

      </form>
    </main>
  )
}

export default AddChapter
