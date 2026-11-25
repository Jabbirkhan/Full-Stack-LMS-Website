import React, { useContext, useEffect, useState } from 'react'
// import { chapters, courses } from '../../assets/assets.js'
import { Context } from '../../context/context.jsx';
import { toast } from 'react-toastify';
import Loader from '../../components/loader.jsx';
import axiosInstance from '../../utils/axiosInstance.js';

const AddLecture = () => {

  const { auth, navigate, educatorAllCourses } = useContext(Context);
  const courses = educatorAllCourses;

  const [video, setVideo] = useState(null);
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(0);
  const [isPreview, setIsPreview] = useState(false);

  const [chapters, setChapters] = useState([]);

  const [courseTitle, setCourseTitle] = useState('');
  const course = courses.find((course) => course.title === courseTitle); // get course
  const courseId = course?._id || '';
  
  const [chapterTitle, setChapterTitle] = useState('');

  const [loader, setLoader] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (auth.status !== 'authenticated' || auth.role !== 'educator') {
        return navigate('/educator-login');
      }

      const chapter = chapters.find((c) => c.title === chapterTitle); // get chapter
      if (!chapter) {
        return toast.warn('Please select a chapter');
      }
      const id = chapter._id;

      const formData = new FormData();
      formData.append("title", title);
      formData.append("duration", duration);
      formData.append("isPreview", isPreview);
      video && formData.append("video", video);

      setLoader(true);
      const response = await axiosInstance.post(`/api/v1/educator/add-lecture/${id}`, formData);
      if (response.data.success) {
        toast.success(response.data.message);
        setVideo(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
  const fetchChapters = async () => {
    // Don't send a request if no course is selected
    if (!courseId) {
      setChapters([]);
      toast.warn("Please select a course")
      return
    }

    try {
      setLoader(true);
      const response = await axiosInstance.get(`/api/v1/educator/course-all-chapters/${courseId}`);
      if (response.data.success) {
        setChapters(response.data.chapters);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  };

  fetchChapters();
}, [courseId]);

  if(loader){
    return <Loader />
  }

  return (
    <main className='w-full min-h-screen p-2 sm:p-4 md:p-6 bg-white'>
      <h2 className='text-3xl font-semibold text-primary-700 mb-5'>Create New Chapter</h2>
      <form onSubmit={onSubmitHandler} className='bg-gray-50 p-4 rounded-2xl'>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Select Video</label>
          <label htmlFor='video'>
            {!video ?
              <div className='w-40 h-40 rounded-2xl text-gray-400 bg-white flex justify-center items-center'>Select video</div>
              :
              <video src={URL.createObjectURL(video)} controls preload="metadata" className='w-40 h-40 object-cover rounded-2xl' alt="lecture-video.mp4" />
            }
            <input type="file" accept="video/*" id='video' onChange={(e)=>setVideo(e.target.files[0])} hidden/>
          </label>
        </div>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Select Course</label>
          <select onChange={(e) => setCourseTitle(e.target.value)} value={courseTitle} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
            <option value="">Select Course</option>
            {courses.map((course, index) => (
              <option key={course._id}>{course.title}</option>
            ))}
          </select>
        </div>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Select Chapter</label>
          <select onChange={(e) => setChapterTitle(e.target.value)} value={chapterTitle} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
            <option value="">Select Chapter</option>
            {chapters.map((chapter, index) => (
              <option key={chapter._id}>{chapter.title}</option>
            ))}
          </select>
        </div>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Lecture Title</label>
          <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Write your lecture title...' required />
        </div>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Lecture Duration</label>
          <input onChange={(e) => setDuration(e.target.value)} value={duration} type="number" min={0} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Lecture duration (35)...' required />
        </div>

        <div className='flex items-center gap-2 mb-2'>
          <label>Is Preview</label>
          <input
            className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'
            type="checkbox"
            checked={isPreview}
            onChange={(e) => setIsPreview(e.target.checked)}
          />
        </div>

        <button type='submit' className='mt-5 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-800 transition-all duration-200 cursor-pointer'>Add Lecture</button>

      </form>
    </main>
  )
}

export default AddLecture
