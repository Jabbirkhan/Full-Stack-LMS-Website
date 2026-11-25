import React, { useEffect, useState, useContext, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { FaCertificate, FaMobile, FaCalendarTimes, FaEye, FaEyeSlash, FaPlay, FaLock, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Context } from '../context/context';
import Loader from '../components/loader';
import axiosInstance from '../utils/axiosInstance.js';

const CourseDetail = () => {

    const { id } = useParams();
    const { allCourses, auth, currency, navigate } = useContext(Context);
    const courses = allCourses;

    const [chapters, setChapters] = useState([]);
    const [lectures, setLectures] = useState([]);
    const [ratings, setRatings] = useState([]);
    const [enrollments, setEnrollments] = useState([] || 0);

    const [paymentMethod, setPaymentMethod] = useState('');

    const [lectureVideoUrl, setLectureVideoUrl] = useState('');

    // const course = courses.find((c) => c._id === id);
    const course = useMemo(() => {
        return courses.find((c) => c._id === id);
    }, [courses, id]);

    const courseChapters = chapters.filter((c) => c.courseId === id);

    const calculateLectureTime = (time) => {
        if (time >= 60) {
            const hours = Math.floor(time / 60);
            const minutes = time % 60;
            return `${hours}h ${minutes}m`;
        } else {
            return `${time}m`;
        }
    };

    const [loader, setLoader] = useState(false);

    const fetchCourseChapters = async (id) => {
        try {
            setLoader(true);
            const response = await axiosInstance.get(`/api/v1/student/course-all-chapters/${id}`);
            if (response.data.success) {
                setChapters(response.data.chapters);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const fetchChapterLectures = async (id) => {
        try {
            setLoader(true);
            const response = await axiosInstance.get(`/api/v1/student/chapter-all-lectures/${id}`);
            if (response.data.success) {
                setLectures(response.data.lectures);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const fetchCourseRating = async (id) => {
        try {
            setLoader(true);
            const response = await axiosInstance.get(`/api/v1/student/course-rating/${id}`);
            if (response.data.success) {
                setRatings(response.data.ratings);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const fetchCourseEnrollments = async (id) => {
        try {
            setLoader(true);
            const response = await axiosInstance.get(`/api/v1/student/course-total-enrollments/${id}`);
            if (response.data.success) {
                setEnrollments(response.data.enrollments);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const createEnrollment = async (id) => {
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'student') {
                navigate('/student-login');
            }

            if (!paymentMethod) {
                return toast.warn("Please select payment method!");
            }

            setLoader(true);

            const idempotencyKey = sessionStorage.getItem("stripeCheckoutKey") || crypto.randomUUID();
            sessionStorage.setItem("stripeCheckoutKey", idempotencyKey);
            
            const response = await axiosInstance.post(`/api/v1/student/create-enrollment/${id}`, {paymentMethod, idempotencyKey});
            if (response.data.success) {
                toast.success(response.data.message);
                const {session_url} = response.data;
                window.location.replace(session_url);
                sessionStorage.removeItem("stripeCheckoutKey");
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'student') {
            fetchCourseChapters(id);
            fetchChapterLectures(id);
            fetchCourseRating(id);
            fetchCourseEnrollments(id);
        }
    }, [id, auth]);

    const calculateAverageRating = (ratings) => {
        if (ratings.length === 0) {
            return 0;
        }

        // Brute force
        let totalRating = 0;
        ratings.forEach((r) => {
            totalRating += r.rating;
        })
        return totalRating / ratings.length;

        // Optimized
        // const totalRating = ratings.reduce((acc, r) => acc + r.rating, 0);
        // return totalRating / ratings.length;
    }

    if (!course) {
        return (
            <main className="w-full min-h-screen flex justify-center items-center">
                <h2 className='text-3xl font-semibold text-secondary-500'>Loading course...</h2>
            </main>
        );
    }

    if (loader) {
        return <Loader />
    }

    return (
        <main className='w-full min-h-screen px-2 sm:px-4 md:px-6 mt-15'>
            <section className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 py-10'>

                {/* left side */}
                <div className='w-full'>
                    <div className='w-full'>
                        <p className='w-fit px-4 py-2 rounded-2xl bg-primary-200 text-primary-800 mb-2'>{course.category}</p>
                        <h2 className='text-4xl font-bold mb-5'>{course.title}</h2>
                        <img src={course.thumbnail} className='w-full h-60 object-cover rounded-sm' alt="course-thumbnail" />
                        <div className='flex justify-between items-center gap-1'>
                            <div className='flex items-center gap-1 mt-1'>
                                {/* average rating */}
                                <p>{calculateAverageRating(ratings)}</p>
                                {/* stars according to rating */}
                                <div className='flex items-center gap-1'>
                                    {[...Array(5)].map((_, index) => (
                                        index < Math.floor(calculateAverageRating(ratings)) ? (
                                            <FaStar className='text-tertiary-500' key={index} />
                                        ) : (
                                            <FaStar className='text-neutral-300' key={index} />
                                        )
                                    ))}

                                    {/* {[...Array(5)].map((_, index) => {
                                        const avg = calculateAverageRating(ratings);
                                        if (index + 1 <= Math.floor(avg)) {
                                            return <FaStar key={index} />;
                                        }

                                        if (index < avg) {
                                            return <FaStarHalfAlt key={index} />;
                                        }

                                        return <FaStar className="text-neutral-300" key={index} />;
                                    })} */}
                                </div>
                                {/* total ratings */}
                                <p>{ratings.length}</p>
                            </div>
                            {/* total enrolled students */}
                            <p>{enrollments ? enrollments.length : 0} Students</p>
                        </div>


                        {/* Overview */}
                        <div className='mt-5'>
                            <h4 className='text-lg font-semibold mb-2 underline'>OverView</h4>
                            <p dangerouslySetInnerHTML={{ __html: course.description }}></p>
                        </div>

                        {/* Instructor */}
                        <div className='mt-5'>
                            <h4 className='text-lg font-semibold mb-2 underline'>Instructor</h4>
                            <div className='bg-white rounded-md shadow-md p-4'>
                                <div className='flex items-center gap-3'>
                                    <img
                                        src={course.educatorId.avatar}
                                        alt={course.educatorId.name}
                                        className='w-16 h-16 rounded-full object-cover'
                                    />
                                    <div>
                                        <p className='font-semibold'>{course.educatorId.name}</p>
                                        <p className='text-sm text-muted-foreground text-primary-500'>
                                            {course.educatorId.professionalTitle}
                                        </p>
                                        <p className='text-sm text-neutral-500'>
                                            {course.educatorId.about}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* skills */}
                        <div className='mt-5'>
                            <h4 className='text-lg font-semibold mb-2 underline'>Skills</h4>
                            <div className='flex items-center gap-2 flex-wrap'>
                                {course.educatorId.skills && course.educatorId.skills.map((skill, index) => (
                                    <p key={index} className='px-4 py-2 rounded-2xl bg-primary-200 text-primary-800 mb-2'>{skill}</p>
                                ))}
                            </div>
                        </div>

                    </div>

                    <div className='mt-10'>
                        <h3 className='text-xl font-semibold my-4'>Curriculum</h3>
                        <div className='bg-neutral-100 rounded-sm'>
                            {courseChapters && courseChapters.map((chapter, index) => {
                                const chapterLectures = lectures.filter(
                                    (lecture) => lecture.chapterId === chapter._id
                                );
                                const totalDuration = chapterLectures.reduce(
                                    (acc, lecture) => acc + lecture.duration,
                                    0
                                );

                                return (
                                    <div key={chapter._id}>
                                        {/* Chapter */}
                                        <div className="mb-2 border-b border-primary-400 bg-primary-100 p-3">
                                            <div className="flex flex-col items-start gap-1">
                                                <h4 className="text-lg font-semibold">
                                                    {chapter.title}
                                                </h4>
                                                <p>{chapterLectures.length} Lectures - {calculateLectureTime(totalDuration)}</p>
                                            </div>
                                        </div>

                                        {/* Lectures */}
                                        <div className="ml-6">
                                            {chapterLectures && chapterLectures.map((lecture) => (
                                                <div key={lecture._id} className="flex justify-between items-center gap-2 mb-5 py-2">
                                                    <div className='flex items-center gap-2'>
                                                        {
                                                            lecture.isPreview ? (
                                                                <FaPlay onClick={() => setLectureVideoUrl(lecture.video)} className="text-primary-600 hover:text-primary-700 cursor-pointer" />
                                                            ) : (
                                                                <FaLock className="text-primary-600" />
                                                            )
                                                        }
                                                        <h4 className='font-semibold'>{lecture.title}</h4>
                                                    </div>
                                                    <div className='flex items-center gap-2 pr-4'>
                                                        <p>{calculateLectureTime(lecture.duration)}</p>
                                                        {lecture.isPreview ? <FaEye className="text-primary-600" /> : <FaEyeSlash className="text-primary-600" />}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* right side */}
                <div className='w-full'>
                    <div>
                        <video src={lectureVideoUrl} className='w-full h-88 rounded-lg bg-black shadow-md' controls autoPlay />
                    </div>
                    <div className='w-full bg-neutral-100 rounded-md p-4 mt-5'>
                        <div className='flex items-end gap-2'>
                            <h2 className='text-3xl font-bold'>{currency}{Math.floor(course.price - (course.price * course.discount) / 100)}</h2>
                            <p className='text-base line-through'>{currency}{course.price}</p>
                            <p className='text-primary-600'>{course.discount}% Off</p>
                        </div>
                        <div className="max-w-sm w-full flex flex-col justify-start items-start mt-4 gap-3">
                            <h2 className="text-lg font-semibold mb-2">Payment Method</h2>
                            <div className="flex justify-between items-center gap-2">
                                <div onClick={() => setPaymentMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                                    <input type="checkbox" required />
                                    <p className='text-sm text-gray-500 font-medium mx-4'>Stripe</p>
                                </div>
                            </div>
                        </div>
                        <button type='button' onClick={() => createEnrollment(course._id)} className='w-full mt-4 px-4 py-3 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-800 transition-all duration-200 cursor-pointer'>
                            Enroll Now
                        </button>
                        <div className='pt-10'>
                            <h4 className='mb-2 font-semibold'>This Course includes:</h4>
                            <div className='flex items-center gap-2 mb-2'>
                                <FaCalendarTimes className='text-neutral-500' />
                                <p className='text-sm'>Life time access</p>
                            </div>
                            <div className='flex items-center gap-2 mb-2'>
                                <FaMobile className='text-neutral-500' />
                                <p className='text-sm'>Access on mobile on TV</p>
                            </div>
                            <div className='flex items-center gap-2'>
                                <FaCertificate className='text-neutral-500' />
                                <p className='text-sm'>Certificate of completion</p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </main>
    )
}

export default CourseDetail
