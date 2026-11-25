import React, { useContext, useEffect, useState } from 'react'
import { FaCamera } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { Context } from '../context/context.jsx';
import axiosInstance from '../utils/axiosInstance.js';
import Loader from '../components/loader.jsx';

const Profile = () => {
  const { auth, studentProfile, fetchStudentProfile, navigate } = useContext(Context);
  const profile = studentProfile;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState(null);

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (profile) {
      setAvatar(profile.avatar || null);
      setName(profile.name || '');
      setEmail(profile.email || '');
      setPhone(profile.phone || '');
    }
  }, [profile]);

  const [loader, setLoader] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  const onSubmitHandler = async () => {
    try {
      if(auth.status !== 'authenticated' || auth.role !== 'student'){
        return navigate('/student-login');
      }
      setLoader(true);
      setLoadingMessage('Updating profile...');

      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      avatar && formData.append('avatar', avatar);

      const response = await axiosInstance.patch('/api/v1/student/update-profile', formData);
      if(response.data.success){
        toast.success(response.data.message);
        fetchStudentProfile();
        setIsEditing(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
      setLoadingMessage('');
    }
  }

  const deleteAccount = async () => {
    try {
      if(auth.status !== 'authenticated' || auth.role !== 'student'){
        return navigate('/student-login');
      }
      setLoader(true);
      setLoadingMessage('Deleting account...');
      const response = await axiosInstance.delete('/api/v1/student/delete-account');
      if(response.data.success){
        toast.success(response.data.message);
        navigate('/student-login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
      setLoadingMessage('');
    }
  }

  if(loader){
    return <Loader message={loadingMessage} />
  }

  return (
    <div className='w-full bg-neutral-50 mt-15'>
      <div className='max-w-6xl mx-auto px-2 sm:px-4 md:px-6 py-5'>

        {/* profile section */}
        <section className='relative my-5 bg-secondary-50 rounded-xl p-6 flex flex-col sm:flex-row justify-between md:items-end gap-4'>

          {/* profile information on left side */}
          <div className='flex flex-col md:flex-row items-center gap-4'>
            {/* profile image */}
            <div className='relative'>
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#dec29a]/30">
                {
                  avatar &&  <img src={typeof avatar === 'string' ? avatar : URL.createObjectURL(avatar)} alt="avatar" />
                }
              </div>
              {isEditing && <label htmlFor="image" className='absolute bottom-2 right-2 w-10 h-10 rounded-full bg-primary-400 hover:bg-primary-600 text-primary-800 flex justify-center items-center transition-all duration-200 cursor-pointer'>
                <FaCamera/>
                <input type="file" id='image' onChange={(e)=>setAvatar(e.target.files[0])} hidden/>
              </label>}
              {!avatar && <p className="absolute top-12 md:top-17 right-7 md:right-12 text-gray-400">No Image</p>}
            </div>
            {/* profile detail */}
            <div>
              <input
                className={`border-none outline-none mb-1 ${isEditing ? 'bg-white rounded-md px-4 py-2' : 'text-xl font-semibold'}`}
                type="text"
                value={name}
                disabled={!isEditing}
                onChange={(e)=>setName(e.target.value)}
              />
              <p className='text-sm text-gray-600'>{email}</p>
            </div>
          </div>

          {/* buttons on right side*/}
          <div className='md:h-40 flex items-end gap-2'>
            { !isEditing &&
              <button onClick={()=>setIsEditing(true)} className='bg-secondary-600 px-4 py-2 rounded-md text-white hover:bg-secondary-800 transition-all duration-200 cursor-pointer'>Edit</button>
            }
            { isEditing &&
              <button onClick={()=>onSubmitHandler()} className='bg-primary-600 px-4 py-2 rounded-md text-white hover:bg-primary-800 transition-all duration-200 cursor-pointer'>Save</button>
            }
            { isEditing &&
              <button onClick={()=>setIsEditing(false)} className='bg-red-600 px-4 py-2 rounded-md text-white hover:bg-red-800 transition-all duration-200 cursor-pointer'>Cancel</button>
            }
          </div>

          <button onClick={()=>deleteAccount()} className='absolute top-4 right-6 border border-red-400 px-4 py-2 rounded-md text-red-800 hover:bg-red-500 hover:text-white transition-all duration-200 cursor-pointer'>Delete Account</button>

        </section>

        {/* Profile other information */}
        <section className='max-w-xl my-2 bg-secondary-50 rounded-xl p-6'>
          <div className='mb-2'>
            <h3 className='text-lg font-medium mb-1'>Phone Number</h3>
            <input
              className={`w-full border-none outline-none mb-1 ${isEditing ? 'bg-white rounded-md px-4 py-2' : 'text-base'}`}
              type="number"
              value={phone}
              disabled={!isEditing}
              onChange={(e)=>setPhone(e.target.value)}
            />
          </div>
        </section>

      </div>
    </div>
  )
}

export default Profile
