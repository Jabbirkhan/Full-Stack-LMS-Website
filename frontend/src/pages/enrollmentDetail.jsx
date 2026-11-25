import React, { useEffect, useState, useContext, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { FaCertificate, FaMobile, FaCalendarTimes, FaEye, FaEyeSlash, FaPlay, FaLock, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Context } from '../context/context';
import Loader from '../components/loader';
import axiosInstance from '../utils/axiosInstance.js';

const EnrollmentDetail = () => {

    const { id } = useParams();
    const { auth, currency, navigate, enrollments, allCourses } = useContext(Context);
    const courses = allCourses;

    const course = useMemo(() => {
        return courses.find((c) => c._id === id);
    }, [courses, id]);

    const [chapters, setChapters] = useState([]);
    const [lectures, setLectures] = useState([]);
    const [ratings, setRatings] = useState([]);
    const [courseEnrollments, setCourseEnrollments] = useState([] || 0);

    const [courseId, setCourseId] = useState('');
    const [lectureId, setLectureId] = useState('');

    const [studentRating, setStudentRating] = useState(null);
    const [selectedRating, setSelectedRating] = useState(0);

    const [lectureVideoUrl, setLectureVideoUrl] = useState('');

    const enrollment = enrollments.find((enrollment) => enrollment.courseId._id === id);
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
                setCourseEnrollments(response.data.enrollments);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const fetchLectureVideo = async (courseId, lectureId) => {
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'student') {
                navigate('/student-login')
            }

            setLoader(true);

            const response = await axiosInstance.get(`/api/v1/student/fetch-lecture-video?courseId=${courseId}&lectureId=${lectureId}`);
            if (response.data.success) {
                setLectureVideoUrl(response.data.videoUrl);
                console.log("Lecture video url", lectureVideoUrl);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const fetchStudentRating = async (courseId) => {
        try {
            setLoader(true);

            const response = await axiosInstance.post(`/api/v1/student/student-rating-on-course/${courseId}`);
            if (response.data.success) {
                setStudentRating(response.data.rating);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    };

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'student') {
            fetchCourseChapters(id);
            fetchChapterLectures(id);
            fetchCourseRating(id);
            fetchCourseEnrollments(id);
            fetchStudentRating(id);
        }
    }, [id, auth]);

    const addStudentRating = async () => {
        if (!selectedRating) {
            toast.error('Please select a rating');
            return;
        }

        try {
            setLoader(true);

            const response = await axiosInstance.post(`/api/v1/student/add-rating/${id}`, { rating: selectedRating });
            if (response.data.success) {
                setStudentRating(response.data.rating);
                setSelectedRating(0);

                // Refresh overall course ratings
                fetchCourseRating(id);

                toast.success(response.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    };

    const deleteStudentRating = async () => {
        try {
            setLoader(true);

            const response = await axiosInstance.post(`/api/v1/student/delete-rating/${studentRating._id}`);
            if (response.data.success) {
                setStudentRating(null);

                // Refresh overall ratings
                fetchCourseRating(id);

                toast.success(response.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    };

    const markLectureAsCompleted = async (courseId, lectureId) => {
        try {
            setLoader(true);
            const response = await axiosInstance.post(`/api/v1/student/lecture-completed/${courseId}/${lectureId}`);
            // window.location.reload();
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    const sendingIds = (id, lectureId) => {
        fetchLectureVideo(id, lectureId);
        // set the courseId and lectureId in state to be used in markLectureAsCompleted function
        setCourseId(id);
        setLectureId(lectureId);
    }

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

    if (!enrollment) {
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

                <div className='w-full'>
                    <div className='w-full'>
                        <p className='w-fit px-4 py-2 rounded-2xl bg-primary-200 text-primary-800 mb-2'>{enrollment.courseId.category}</p>
                        <h2 className='text-4xl font-bold mb-5'>{enrollment.courseId.title}</h2>
                        <img src={enrollment.courseId.thumbnail} className='w-full h-60 object-cover rounded-sm' alt="course-thumbnail" />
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
                            <p>{courseEnrollments ? courseEnrollments.length : 0} Students</p>
                        </div>

                        {/* Rating */}
                        <div className='mt-5 border-y border-neutral-300 py-5'>
                            <h4 className='text-lg font-semibold mb-3'>
                                Your Rating
                            </h4>

                            {studentRating ? (
                                <div className='flex items-center gap-4'>

                                    {/* Existing rating */}
                                    <div className='flex items-center gap-1'>
                                        {[...Array(5)].map((_, index) => (
                                            <FaStar
                                                key={index}
                                                className={
                                                    index < studentRating.rating
                                                        ? 'text-yellow-500'
                                                        : 'text-neutral-300'
                                                }
                                            />
                                        ))}
                                    </div>

                                    <span className='font-semibold'>
                                        {studentRating.rating}/5
                                    </span>

                                    <button
                                        onClick={deleteStudentRating}
                                        className='px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer'
                                    >
                                        Delete Rating
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <p className='mb-2'>
                                        Rate this course:
                                    </p>

                                    <div className='flex items-center gap-2'>
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <FaStar
                                                key={star}
                                                onClick={() => setSelectedRating(star)}
                                                className={`text-2xl cursor-pointer ${star <= selectedRating
                                                        ? 'text-yellow-500'
                                                        : 'text-neutral-300'
                                                    }`}
                                            />
                                        ))}

                                        {selectedRating > 0 && (
                                            <button
                                                onClick={addStudentRating}
                                                className='ml-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer'
                                            >
                                                Submit
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className='mt-5'>
                            <h4 className='text-lg font-semibold mb-2 underline'>OverView</h4>
                            <p dangerouslySetInnerHTML={{ __html: enrollment.courseId.description }}></p>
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
                                                        {/* <FaPlay onClick={() => fetchLectureVideo(lecture._id)} className="text-primary-600 hover:text-primary-700 cursor-pointer" /> */}
                                                        <FaPlay onClick={() => sendingIds(id, lecture._id)} className="text-primary-600 hover:text-primary-700 cursor-pointer" />
                                                        <h4 className='font-semibold'>{lecture.title}</h4>
                                                    </div>
                                                    <div className='flex items-center gap-2 pr-4'>
                                                        <p>{calculateLectureTime(lecture.duration)}</p>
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
                    <div>
                        <video src={lectureVideoUrl} className='w-full h-88 rounded-lg bg-black shadow-md' controls autoPlay />
                        {
                            lectureVideoUrl && (
                                enrollment.completedLectures.includes(lectureId) ? (
                                    <p className='w-full bg-green-600 text-white py-2 px-4 rounded-lg mt-4 cursor-not-allowed' disabled>
                                        Lecture Completed
                                    </p>
                                ) : (
                                    // courseId and lectureId come from state
                                    <button onClick={() => markLectureAsCompleted(courseId, lectureId)} className='w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 cursor-pointer'>
                                        Mark as completed
                                    </button>
                                )
                            )
                        }
                    </div>
                </div>

            </section>
        </main>
    )
}

export default EnrollmentDetail
