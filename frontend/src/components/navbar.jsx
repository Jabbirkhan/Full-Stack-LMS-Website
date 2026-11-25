import React, { useContext, useState } from 'react'
import { FaSearch, FaBars, FaUserCircle, FaArrowLeft } from "react-icons/fa";
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Context } from '../context/context';
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance.js';
import Loader from './loader';

const Navbar = () => {

  const { auth, navigate, setAuth, studentProfile } = useContext(Context);
  const profile = studentProfile || {};

  const [visible, setVisible] = useState(false);
  const [loader, setLoader] = useState(false);
  const location = useLocation();

  if (location.pathname === '/student-login' || location.pathname === '/student-forget-password' || location.pathname === '/verify-email' || location.pathname === '/terms-of-services' || location.pathname === '/privacy-policy') {
    return null;
  }

  const handleLogout = async () => {
    try {
      if (auth.status === 'authenticated' || auth.role === 'student') {
        setLoader(true);
        const response = await axiosInstance.post('/api/v1/student/logout', {});
        if (response.data.success) {
          toast.success(response.data.message || "Logged out successfully");
          setAuth({
            status: 'unauthenticated',
            role: null
          });
        }
      }
    } catch (error) {
      if (error.response.status !== 401) {
        toast.error(error.response?.data?.message);
      }
    } finally {
      setLoader(false);
    }
  }

  const sendOtpForEmailVerification = async () => {
    try {
      if (auth.status !== 'authenticated' || auth.role !== 'student') {
        return navigate('/login');
      }

      setLoader(true);
      const response = await axiosInstance.get('/api/v1/student/send-verify-email-otp');
      if (response.data.success) {
        toast.success(response.data.message);
        navigate('/verify-email');
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  if (loader) {
    return <Loader />
  }

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white border-b border-primary-200">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 h-14 py-1 lg:px-10">
        {/* Logo */}
        <Link to='/'>
          <h1 className="bg-primary-600 bg-clip-text text-2xl md:text-3xl font-bold text-transparent">
            CourseHub
          </h1>
        </Link>
        {/* Navigation */}
        <ul className="hidden items-center gap-10 md:flex studentNavbar">
          <NavLink to="/" className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Home
          </NavLink>
          <NavLink to="/courses" className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Courses
          </NavLink>
          <NavLink to="/about" className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            About
          </NavLink>
          <NavLink to="/contact" className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Contact
          </NavLink>
          <NavLink to="/my-enrollments" className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            My Enrollments
          </NavLink>

        </ul>
        {/* Right Side */}
        <div className="flex items-center gap-5">

          <div className="relative group">
            <FaUserCircle className="text-2xl sm:text-3xl md:text-4xl  text-primary-500 hover:text-primary-600 transition-all duration-300 cursor-pointer" />
            <div className="absolute z-50 top-full right-0 mt-0 w-48 bg-primary-100 rounded-md shadow-lg hidden group-hover:block">
              <Link to="/profile" className="block px-4 py-2 text-sm text-primary-800 hover:bg-primary-200 hover:text-white transition-all duration-300 cursor-pointer">Profile</Link>
              {profile.isAccountVerified ? (
                <p className="px-4 py-2 text-sm text-primary-800 hover:bg-primary-200 hover:text-white transition-all duration-300 cursor-pointer">
                  Verified
                </p>
              ) : (
                <p
                  onClick={sendOtpForEmailVerification}
                  className="px-4 py-2 text-sm text-primary-800 hover:bg-primary-200 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  Verify email
                </p>
              )}
              <Link onClick={handleLogout} className="block px-4 py-2 text-sm text-primary-800 hover:bg-primary-200 hover:text-white transition-all duration-300 cursor-pointer">Logout</Link>
            </div>
          </div>

          <div onClick={() => setVisible(true)} className="md:hidden">
            <FaBars className="text-2xl sm:text-3xl text-primary-500 hover:text-primary-600 transition-all duration-300 cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Navbar for mobile screen */}
      <nav className={`fixed top-0 left-0 w-full h-screen bg-secondary-800 backdrop-blur-xl z-60 transition-all duration-300 ${visible ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='p-4 w-full flex justify-start items-center gap-2 border-b-2 text-white'>
          <FaArrowLeft className='text-lg cursor-pointer' onClick={() => setVisible(false)} />
          <p className='text-xl' onClick={() => setVisible(false)}>Back</p>
        </div>

        <ul className="flex flex-col items-center gap-5 text-white studentNavbar pt-5" onClick={(e) => e.stopPropagation()}>
          <NavLink to="/" onClick={() => setVisible(false)} className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Home
          </NavLink>
          <NavLink to="/courses" onClick={() => setVisible(false)} className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Courses
          </NavLink>
          <NavLink to="/about" onClick={() => setVisible(false)} className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            About
          </NavLink>
          <NavLink to="/contact" onClick={() => setVisible(false)} className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            Contact
          </NavLink>
          <NavLink to="/my-enrollments" onClick={() => setVisible(false)} className="pb-1 text-sm font-semibold uppercase transition hover:border-b-2">
            My Enrollments
          </NavLink>
        </ul>
      </nav>

    </header>
  )
}

export default Navbar
