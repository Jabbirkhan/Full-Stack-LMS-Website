import { useRef, useMemo, useState, useContext } from 'react'
import { NavLink } from 'react-router-dom'
import JoditEditor from 'jodit-react';
import { toast } from 'react-toastify';
import axiosInstance from '../../utils/axiosInstance.js';
import Loader from '../../components/loader';
import { Context } from '../../context/context';

const AddCourse = () => {

  const { auth, navigate } = useContext(Context);

  const [thumbnail, setThumbnail] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [language, setLanguage] = useState('');
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(0);

  const [loader, setLoader] = useState(false);

  const editor = useRef(null);

  const config = useMemo(() => ({
    readonly: false,
    placeholder: 'Write your course description...',
    minHeight: 300
  }), []);

  const onSubmitHandler = async(e) => {
    e.preventDefault();
    try {
      if(auth.status !== 'authenticated' || auth.role !== 'educator'){
        return navigate('/educator-login');
      }

      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('level', level);
      formData.append('language', language);
      formData.append('price', price);
      formData.append('discount', discount);
      thumbnail && formData.append('thumbnail', thumbnail);

      setLoader(true);
      const response = await axiosInstance.post('/api/v1/educator/add-course', formData);
      if(response.data.success){
        toast.success(response.data.message);
        setTitle('');
        setDescription('');
        setCategory('');
        setLevel('');
        setLanguage('');
        setPrice(0);
        setDiscount(0);
        setThumbnail(null);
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
      <h2 className='text-3xl font-semibold text-primary-700 mb-5'>Create New Course</h2>
      <form onSubmit={onSubmitHandler} className='bg-gray-50 p-4 rounded-2xl'>

        <div className='flex flex-col gap-1 mb-2'>
          <label>Select thumbnail</label>
          <label htmlFor='thumbnail'>
            {!thumbnail ?
              <div className='w-40 h-40 rounded-2xl text-gray-400 bg-white flex justify-center items-center'>Select thumbnail</div>
              :
              <img src={URL.createObjectURL(thumbnail)} className='w-40 h-40 object-cover rounded-2xl' alt="course-thumbnail" />
            }
            <input type="file" id='thumbnail' onChange={(e)=>setThumbnail(e.target.files[0])} hidden/>
          </label>
        </div>
        
        <div className='flex flex-col gap-1 mb-2'>
          <label>Course Title</label>
          <input onChange={(e)=>setTitle(e.target.value)} value={title} type="text" className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Write your course title...' required/>
        </div>
        
        <div className='flex flex-col gap-1 mb-2'>
          <label>Course Description</label>
          <div className='w-full overflow-hidden'>
            <JoditEditor
              ref={editor}
              config={config}
              value={description}
              onChange={(newContent)=>setDescription(newContent)}
            />
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-2'>

          <div className='flex flex-col gap-1'>
            <label>Course Category</label>
            <select onChange={(e)=>setCategory(e.target.value)} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
              <option value="">Select Category</option>
              <option value="Development">Development</option>
              <option value="System Design">System Design</option>
              <option value="DevOps">DevOps</option>
            </select>
          </div>
          
          <div className='flex flex-col gap-1'>
            <label>Course Level</label>
            <select onChange={(e)=>setLevel(e.target.value)} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
              <option value="">Select Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advance">Advance</option>
            </select>
          </div>
          
          <div className='flex flex-col gap-1'>
            <label>Course Language</label>
            <select onChange={(e)=>setLanguage(e.target.value)} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200'>
              <option value="">Select Language</option>
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
              <option value="Chinese">Chinese</option>
            </select>
          </div>

        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2'>
          <div className='flex flex-col gap-1 mb-2'>
            <label>Course Price</label>
            <input onChange={(e)=>setPrice(e.target.value)} value={price} type="number" min={0} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Write your course price...' required/>
          </div>
          <div className='flex flex-col gap-1 mb-2'>
            <label>Course Discount % Percentage</label>
            <input onChange={(e)=>setDiscount(e.target.value)} value={discount} type="number" min={0} max={100} className='p-2 border-none outline-none bg-white rounded-md focus:ring-1 focus:ring-secondary-200' placeholder='Write discount price (20%)' required/>
          </div>
        </div>

        <button type='submit' className='mt-5 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-800 transition-all duration-200 cursor-pointer'>Add Course</button>
      
      </form>
    </main>
  )
}

export default AddCourse
