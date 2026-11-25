import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets.js';
import { FaMoneyBillWave,  FaChartLine } from "react-icons/fa6";
import { toast } from 'react-toastify';
import { Context } from '../../context/context';
import axiosInstance from '../../utils/axiosInstance.js';
import Loader from '../../components/loader.jsx';

const EducatorLogin = () => {

  const { setAuth, navigate } = useContext(Context);

  const [state, setState] = useState('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loader, setLoader] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
    if(state === 'register'){
      setLoader(true);
      const response = await axiosInstance.post(`/api/v1/educator/register`, {name, email, password});
      if(response.data.success){
        toast.success(response.data.message);
        setState('login');
      }
    } else {
      setLoader(true);
      const response = await axiosInstance.post(`/api/v1/educator/login`, {email, password});
      if(response.data.success){
        setAuth({
          status: 'authenticated',
          role: response.data.role
        });
        toast.success(response.data.message);
        navigate('/');
      }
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
    <div className='w-full min-h-screen bg-gray-100'>
      <section className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
        {/* left side */}
        <div className='px-2 sm:px-4 md:pl-20 bg-secondary-200 py-5'>
          <h1 className='text-5xl font-bold max-w-sm mt-10'>Empower the next generation</h1>
          <p className='max-w-sm mt-2'>
            Join a community of world-class educators
            and share your expertise with thousands of
            students worldwide.
          </p>
          <div className='mt-8 flex gap-5'>
            <div className='pt-2'><FaChartLine/></div>
            <div>
              <h3 className='text-lg font-medium'>Developer Scale Your Impact</h3>
              <p className='max-w-sm'>Reach students globally without geographical boundaries.</p>
            </div>
          </div>
          <div className='mt-2 flex gap-5'>
            <div className='pt-2'><FaMoneyBillWave/></div>
            <div>
              <h3 className='text-lg font-medium'>Flexible Earnings</h3>
              <p className='max-w-sm'>Monetize your knowledge with a competitive revenue share model.</p>
            </div>
          </div>
          <img src={assets.preLoginImage1} className='mt-5 w-full md:w-[50%] border-2 border-white rounded-2xl object-cover h-40' alt="register-left-side-image" />
        </div>

        {/* right side */}
        <div className='flex justify-center items-center w-full px-2 sm:px-4 md:px-10 my-30'>
          <div className='w-125 bg-white rounded-md py-20 px-10'>
            <h2 className='text-4xl mb-10 font-semibold'>{state === 'register' ? 'Educator Registration' : 'Educator Login'}</h2>
            <form onSubmit={onSubmitHandler} className='flex flex-col space-y-5'>
              { state === 'register' &&
                <input onChange={(e)=>setName(e.target.value)} type="text" className='w-full px-3 py-2 border border-secondary-300 rounded-md outline-none' placeholder='Write your name..' required />
              }
              <input onChange={(e)=>setEmail(e.target.value)} type="email" className='w-full px-3 py-2 border border-secondary-300 rounded-md outline-none' placeholder='Write your email..' required />
              <input onChange={(e)=>setPassword(e.target.value)} type="text" className='w-full px-3 py-2 border border-secondary-300 rounded-md outline-none' placeholder='Write your password..' required />
              {state === 'login' &&
                <p onClick={()=>navigate('/forget-password')} className='text-sm text-secondary-500 hover:underline transition-all duration-200 cursor-pointer'>Forget Password</p>
              }
              <button type='submit' className='mt-5 py-3 bg-primary-600 text-xl font-semibold text-white hover:bg-primary-800 transition-all duration-200 cursor-pointer'>{state === 'register' ? 'Register' : 'Login'}</button>
            </form>
            { state === 'register' &&
              <p className='text-sm mt-2 text-gray-600'>I have an account. <span className='text-secondary-500 hover:underline transition-all duration-200 cursor-pointer' onClick={()=>setState('login')}>SignIn</span></p>
            }
            { state === 'login' &&
              <p className='text-sm mt-2 text-gray-600'>I don't have an account. <span className='text-secondary-500 hover:underline transition-all duration-200 cursor-pointer' onClick={()=>setState('register')}>SignUp</span></p>
            }
          </div>
        </div>

      </section>
    </div>
  )
}

export default EducatorLogin
