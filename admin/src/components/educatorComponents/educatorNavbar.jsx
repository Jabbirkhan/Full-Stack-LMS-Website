import React, { useContext } from 'react';
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Context } from '../../context/context';
import axiosInstance from '../../utils/axiosInstance.js';
import Loader from '../loader.jsx';
import { useState } from 'react';

const EducatorNavbar = () => {

    const { setVisible, auth, setAuth, navigate, educatorProfile } = useContext(Context);
    const profile = educatorProfile;

    const location = useLocation();
    if (location.pathname === '/owner-login') {
        return null
    }

    const [loader, setLoader] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');

    const handleLogout = async () => {
        try {
            if (auth.status !== "authenticated" || auth.role !== "educator") {
                return navigate("/educator-login");
            }

            setLoader(true);
            setLoadingMessage("Logging out...");
            const response = await axiosInstance.post("/api/v1/educator/logout", {});
            if (response.data.success) {
                toast.success(response.data.message);
                setAuth({
                    status: "unauthenticated",
                    role: null,
                });
            }
        } catch (error) {
            if (error.response.status !== 401) {
                toast.error(error.response?.data?.message);
            }
        } finally {
            setLoader(false);
            setLoadingMessage("");
        }
    }

    const sendOtpForEmailVerification = async () => {
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'educator') {
                return navigate('/educator-login');
            }

            setLoader(true);
            setLoadingMessage('Sending OTP for email verification on your registered email...');
            const response = await axiosInstance.get('/api/v1/educator/send-verify-email-otp');
            if (response.data.success) {
                toast.success(response.data.message);
                navigate('/verify-email');
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
            setLoadingMessage('');
        }
    }

    if (loader) {
        return <Loader message={loadingMessage} />
    }

    return (
        <div className='fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-20 flex justify-between items-center py-1 h-14 bg-white border-b border-primary-500'>
            <div className='flex items-center gap-2'>
                <FaBars onClick={() => setVisible(true)} className='sm:hidden text-lg sm:text-xl text-primary-600 hover:text-primary-700 transition-all duration-300 cursor-pointer' />
                <h2 className='text-2xl sm:text-3xl font-bold bg-linear-to-r from-primary-600 via-secondary-600 to-tertiary-500 bg-clip-text text-transparent'>CourseHub</h2>
            </div>
            <div className='relative group'>
                <FaUserCircle className='text-2xl sm:text-3xl md:text-4xl text-primary-600 hover:text-primary-700 transition-all duration-300 cursor-pointer' />
                <div className='absolute top-full right-0 mt-0 hidden group-hover:block w-48 p-2 bg-primary-100'>
                    <Link to='/educator-profile'>
                        <p className='hover:bg-primary-400/70 hover:text-white px-4 py-2 cursor-pointer text-neutral-500'>Profile</p>
                    </Link>
                    <p onClick={handleLogout} className='hover:bg-primary-400/70 hover:text-white px-4 py-2 cursor-pointer text-neutral-500'>
                        {auth.status === "authenticated" ? "Logout" : "login"}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default EducatorNavbar
