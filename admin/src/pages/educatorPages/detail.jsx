import React, { useEffect, useState } from 'react'
import { useContext } from 'react';
import { useParams } from 'react-router-dom'
import { Context } from '../../context/context.jsx';
import { FaTrash, FaPen, FaEye, FaEyeSlash, FaPlay, FaLock, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axiosInstance from '../../utils/axiosInstance.js';
import Loader from '../../components/loader.jsx';

const Detail = () => {

    const { id } = useParams();
    const { educatorAllCourses, auth } = useContext(Context);
    const courses = educatorAllCourses;

    const [chapters, setChapters] = useState([]);
    const [lectures, setLectures] = useState([]);
    const [ratings, setRatings] = useState([]);
    const [enrollments, setEnrollments] = useState([]);

    const [lectureVideoUrl, setLectureVideoUrl] = useState('');

    const course = courses.find((c) => c._id === id);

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
            const response = await axiosInstance.get(`/api/v1/educator/course-all-chapters/${id}`);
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
            const response = await axiosInstance.get(`/api/v1/educator/chapter-all-lectures/${id}`);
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
            const response = await axiosInstance.get(`/api/v1/educator/course-rating/${id}`);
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
            const response = await axiosInstance.get(`/api/v1/educator/course-total-enrollments/${id}`);
            if (response.data.success) {
                setEnrollments(response.data.enrollments);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'educator') {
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

    const deleteChapter = async (id) => {
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'educator') {
                return navigate('/educator-login');
            }

            setLoader(true);
            const response = await axiosInstance.delete(`/api/v1/educator/delete-chapter/${id}`);
            if (response.data.success) {
                toast.success(response.data.message);
                setLectureVideoUrl('');
                setChapters(chapters.filter((c) => c._id !== id));
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const deleteLecture = async (id) => {
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'educator') {
                return navigate('/educator-login');
            }

            setLoader(true);
            const response = await axiosInstance.delete(`/api/v1/educator/delete-lecture/${id}`);
            if (response.data.success) {
                toast.success(response.data.message);
                setLectureVideoUrl('');
                setLectures(lectures.filter((l) => l._id !== id));
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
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
        <main className='w-full min-h-screen px-2 sm:px-4 md:px-6'>
            <section className='grid grid-cols-1 md:grid-cols-2 gap-4 py-10'>

                <div className='w-full'>
                    <div className='w-full'>
                        <h2 className='text-3xl font-black text-primary-500 mb-5'>{course.title}</h2>
                        <img src={course.thumbnail} className='w-full h-60 object-cover rounded-sm' alt="course-thumbnail" />
                        <div className='flex justify-between items-center gap-1'>
                            <div className='flex items-center gap-1'>
                                {/* average rating */}
                                <p>{calculateAverageRating(ratings)}</p>
                                {/* stars according to rating */}
                                <div className='flex items-center gap-1'>
                                    {/* {[...Array(5)].map((_, index) => (
                                            index < Math.floor(calculateAverageRating(ratings)) ? (
                                                <FaStar className='text-tertiary-500' key={index} />
                                            ) : (
                                                <FaStar className='text-neutral-300' key={index} />
                                            )
                                    ))} */}

                                    {[...Array(5)].map((_, index) => {
                                        const avg = calculateAverageRating(ratings);
                                        if (index + 1 <= Math.floor(avg)) {
                                            return <FaStar key={index} className="text-tertiary-500" />;
                                        }

                                        if (index < avg) {
                                            return <FaStarHalfAlt key={index} />;
                                        }

                                        return <FaStar className="text-neutral-300" key={index} />;
                                    })}
                                </div>
                                {/* total ratings */}
                                <p>{ratings.length}</p>
                            </div>
                            {/* total enrolled students */}
                            <p>{enrollments.length} Students</p>
                        </div>
                        <div className='mt-5'>
                            <h4 className='text-lg font-semibold mb-2 underline'>OverView</h4>
                            <p dangerouslySetInnerHTML={{ __html: course.description }}></p>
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
                                        <div className="flex justify-between items-center gap-2 mb-2 border-b border-primary-400 bg-primary-100 p-3">
                                            <div className="flex flex-col items-start gap-1">
                                                <h4 className="text-lg font-semibold">
                                                    {chapter.title}
                                                </h4>
                                                <p>{chapterLectures.length} Lectures - {calculateLectureTime(totalDuration)}</p>
                                            </div>
                                            <div className='flex items-center -mt-5 gap-2'>
                                                <FaTrash onClick={() => deleteChapter(chapter._id)} className="text-red-600 hover:text-red-700 cursor-pointer" />
                                                <button className="text-primary-600 hover:text-primary-700 cursor-pointer">
                                                    <FaPen />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Lectures */}
                                        <div className="ml-6">
                                            {chapterLectures && chapterLectures.map((lecture) => (
                                                <div key={lecture._id} className="flex justify-between items-center gap-2 mb-5 py-2">
                                                    <div className='flex items-center gap-1'>
                                                        <FaPlay onClick={() => setLectureVideoUrl(lecture.video)} className="text-primary-600 hover:text-primary-700 cursor-pointer" />
                                                        <h4>{lecture.title}</h4>
                                                    </div>
                                                    <p>{calculateLectureTime(lecture.duration)}</p>
                                                    <div className='flex items-center gap-2'>
                                                        {/* {lecture.isPreview ? <FaEye className="text-primary-600" /> : <FaEyeSlash className="text-primary-600" />} */}
                                                        <FaTrash onClick={() => deleteLecture(lecture._id)} className="text-red-600 hover:text-red-700 cursor-pointer" />
                                                        <button className="text-primary-600 hover:text-primary-700 cursor-pointer">
                                                            <FaPen />
                                                        </button>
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

                <div className='w-full'>
                    { lectureVideoUrl ? (
                        <video src={lectureVideoUrl} className='w-full h-88 rounded-lg bg-black shadow-md' controls autoPlay/>
                        ) : (
                        <p className='text-lg font-semibold text-primary-500'>Select a lecture to watch a video</p>
                    )}
                </div>

            </section>
        </main>
    )
}

export default Detail
