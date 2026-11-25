import React from 'react'
import { useContext, useState } from 'react'
import { toast } from 'react-toastify';
import { Context } from '../context/context.jsx';
import Loader from '../components/loader.jsx';
import axiosInstance from '../utils/axiosInstance.js';

const VerifyStudentEmail = () => {

    const { auth, navigate, fetchStudentProfile } = useContext(Context);
    const [otp, setOtp] = useState('');

    const [loader, setLoader] = useState(false);

    const onSubmitHandler = async () => {
        try {
            if (auth.status !== 'authenticated') {
                return navigate('/student-login');
            }

            setLoader(true);
            const response = await axiosInstance.post('/api/v1/user/verify-email-otp', { otp });
            if (response.data.success) {
                toast.success(response.data.message);
                fetchStudentProfile();
                navigate('/');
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
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 px-4 py-10">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-200/40 blur-[100px]"></div>
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-indigo-200/40 blur-[100px]"></div>

            {/* Verification Card */}
            <div className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-xl shadow-gray-200/60 sm:p-10">

                {/* Icon */}
                <div className="mb-6 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary-100 bg-primary-50">
                        <svg
                            className="h-8 w-8 text-primary-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.7"
                                d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                </div>

                {/* Heading */}
                <div className="text-center">
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Verify Your Email
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                        Please check your email. We have sent you a verification OTP to confirm your email address.
                    </p>
                </div>

                {/* OTP Input */}
                <div className="mt-8">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Verification OTP
                    </label>

                    <div className="relative">
                        <svg
                            className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.7"
                                d="M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2zm2 5h6m-6 4h.01M12 13h.01M15 13h.01M9 17h6"
                            />
                        </svg>

                        <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.trim())}
                            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3.5 pl-12 pr-4 text-sm tracking-widest text-gray-900 outline-none transition-all placeholder:tracking-normal placeholder:text-gray-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10"
                            placeholder="Enter verification OTP"
                        />
                    </div>
                </div>

                {/* Verify Button */}
                <button
                    onClick={() => onSubmitHandler()}
                    className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-primary-700"
                >
                    Verify Email

                    <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 12h14m-7-7l7 7-7 7"
                        />
                    </svg>
                </button>

                {/* Footer */}
                <p className="mt-6 text-center text-xs text-gray-400">
                    Secure email verification
                </p>

            </div>
        </div>
    )
}

export default VerifyStudentEmail
