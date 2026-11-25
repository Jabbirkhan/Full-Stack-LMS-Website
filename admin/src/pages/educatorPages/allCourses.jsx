import { useContext, useState } from 'react'
import { FaTrash, FaPen, FaEye } from 'react-icons/fa'
import { Context } from '../../context/context'
import { Link } from 'react-router-dom';
import Loader from '../../components/loader';
import axiosInstance from '../../utils/axiosInstance.js';
import { toast } from 'react-toastify';

const AllCourses = () => {
  const { educatorAllCourses, navigate, auth, setEducatorAllCourses, currency } = useContext(Context);

  const [loader, setLoader] = useState(false);

  const deleteCourse = async (id) => {
    try {
      if(auth.status !== 'authenticated' || auth.role !== 'educator'){
        return navigate('/educator-login');
      }

      setLoader(true);
      const response = await axiosInstance.delete(`/api/v1/educator/delete-course/${id}`);
      if(response.data.success){
        toast.success(response.data.message);
        setEducatorAllCourses(courses.filter((course) => course._id !== id));
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  const courses = educatorAllCourses;

  if(courses.length === 0){
    return (
      <main className='min-h-screen w-full flex justify-center items-center'>
        <h2 className='text-3xl font-semibold text-primary-700'>No Course Found</h2>
      </main>
    )
  }

  const scrollToTop = () => {
    window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
  };

  if(loader){
    return <Loader />
  }
  
  return (
    <main className='min-h-screen w-full'>
      <div className='px-2 sm:px-4 md:px-6'>
        {/* Header section */}
        <section className='my-5'>
          <h2 className='text-3xl font-semibold text-primary-700'>All Published Course</h2>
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
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Status</th>
                <th className='px-6 py-4 text-left text-sm uppercase text-primary-800'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, index) => (
                <tr onClick={()=>scrollToTop()} key={index} className='border-b border-primary-300 hover:bg-primary-100 transition-all duration-200 cursor-pointer'>
                  <td className='px-6 py-4'><img src={course.thumbnail} className='w-24 h-16 rounded-md object-cover' alt="course-thumbnail" /></td>
                  <td className='px-6 py-4'>{course.title}</td>
                  <td className='px-6 py-4'>{course.category}</td>
                  <td className='px-6 py-4'>
                    {currency} {course.price - (course.price * course.discount)/100}
                  </td>
                  <td className='px-6 py-4'>{course.status ? "Active" : "UnActive"}</td>
                  <td className='flex items-center gap-4 px-6 py-10'>
                    <button onClick={()=>deleteCourse(course._id)} className='text-right flex justify-center items-center hover:text-red-600 transition-all duration-200 cursor-pointer'><FaTrash/></button>
                    <button className='text-right flex justify-center items-center hover:text-primary-600 transition-all duration-200 cursor-pointer'><FaPen/></button>
                    <button onClick={()=>navigate(`/detail/${course._id}`)} className='text-right flex justify-center items-center hover:text-tertiary-600 transition-all duration-200 cursor-pointer'><FaEye/></button>
                  </td>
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
              courses.map((course, index) => (
                <div key={index} className='bg-neutral-200 p-1'>
                  <Link onClick={()=>scrollToTop()} to={`/detail/${course._id}`}>
                    <img src={course.thumbnail} className='w-full h-40 object-cover rounded-sm' alt="course-thumbnail" />
                  </Link>
                  <div className='my-1'>
                    <h2 className='text-xl font-semibold mb-1 text-primary-600 line-clamp-1'>{course.title}</h2>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Category</h3>
                      <p>{course.category}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Price</h3>
                      <p>{currency} {course.price - (course.price * course.discount)/100}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 mb-1'>
                      <h3 className='text-lg font-medium'>Status</h3>
                      <p>{course.status ? "Active" : "UnActive"}</p>
                    </div>
                    <div className='flex justify-between items-center gap-1 my-1'>
                      <button onClick={()=>deleteCourse(course._id)} className='w-full px-4 py-2 border border-red-600 text-red-800 rounded-md text-center hover:bg-red-600 hover:text-white transition-all duration-200 cursor-pointer'>Delete</button>
                      <button className='w-full px-4 py-2 border border-primary-600 text-primary-800 rounded-md text-center hover:bg-primary-600 hover:text-white transition-all duration-200 cursor-pointer'>Edit</button>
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

export default AllCourses