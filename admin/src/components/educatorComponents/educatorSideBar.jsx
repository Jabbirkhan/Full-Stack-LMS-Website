import React, { useContext } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa';
import { Context } from '../../context/context';

const EducatorSidebar = () => {

  const { visible, setVisible } = useContext(Context);

  const location = useLocation();
  if (location.pathname === '/educator-login') {
    return null
  }

  return (
    <section className='h-screen'>
      {/* desktop sidebar */}
      <aside className='hidden sm:block sm:w-52 p-5 fixed h-[calc(100vh-60px)] top-14 left-0 overflow-y-auto shadow-2xl'>
        <nav className='flex flex-col gap-3 text-secondary-800 educatorSidebar'>
          <NavLink to='/' className='hover:bg-secondary-200 px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>Add Course</NavLink>
          <NavLink to='/add-chapter' className='hover:bg-secondary-200 px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>Add Chapter</NavLink>
          <NavLink to='/add-lecture' className='hover:bg-secondary-200 px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>Add Lecture</NavLink>
          <NavLink to='/all-courses' className='hover:bg-secondary-200 px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>All Courses</NavLink>
          <NavLink to='/enrollments' className='hover:bg-secondary-200 px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>Enrollments</NavLink>
        </nav>
      </aside>
      {/* side bar for mobile */}
      <nav className={`fixed z-60 top-0 right-0 w-full h-screen bg-secondary-800 flex flex-col gap-3 backdrop-blur-xl educatorSidebar transition-all duration-200 ${visible ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='p-4 w-full flex justify-start items-center gap-2 border-b-2 text-white'>
          <FaArrowLeft className='text-lg cursor-pointer' onClick={() => setVisible(false)} />
          <p className='text-xl' onClick={() => setVisible(false)}>Back</p>
        </div>
        <NavLink to='/' onClick={() => setVisible(false)} className='hover:bg-secondary-400 text-center text-secondary-200 hover:text-white px-2 py-2 rounded-lg border-none outline-none transition-all duration-300 cursor-pointer'>Add Course</NavLink>
        <NavLink to='/all-courses' onClick={() => setVisible(false)} className='hover:bg-secondary-400 text-center text-secondary-200 hover:text-white px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>All Courses</NavLink>
        <NavLink to='/enrollments' onClick={() => setVisible(false)} className='hover:bg-secondary-400 text-center text-secondary-200 hover:text-white px-2 py-2 rounded-lg transition-all duration-300 cursor-pointer'>Enrollments</NavLink>
      </nav>
    </section>
  )
}

export default EducatorSidebar
