import React, { useContext, lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { Context } from './context/context';
import { ToastContainer } from 'react-toastify';
import Navbar from './components/navbar';
import Loader from './components/loader';
import Footer from './components/footer'
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallBack from './components/errorBoundary';

const Login = lazy(() => import('./pages/login'));
const Home = lazy(() => import('./pages/home'));
const CoursesList = lazy(() => import('./pages/coursesList'));
const CourseDetail = lazy(() => import('./pages/courseDetail'));
const MyEnrollments = lazy(() => import('./pages/myEnrollments'));
const EnrollmentDetail = lazy(() => import('./pages/enrollmentDetail'));
const Profile = lazy(() => import('./pages/profile'));
const VerifyStudentEmail = lazy(() => import('./pages/verifyStudentEmail'));
const StudentForgetPassword = lazy(() => import('./pages/studentForgetPassword'));
const Verify = lazy(() => import('./pages/verify'));
const TermsOfServices = lazy(() => import('./pages/termsOfServices'));
const PrivacyPolicy = lazy(() => import('./pages/privacyPolicy'));
const About = lazy(() => import('./pages/about'));
const Contact = lazy(() => import('./pages/contact'));
const NotFound = lazy(() => import('./pages/notFound'));


const App = () => {

  const { auth } = useContext(Context);

  const location = useLocation();

  if (auth.status === 'checking') {
    return <Loader />
  }

  if (auth.status === 'unauthenticated' && location.pathname !== '/student-login' && location.pathname !== '/student-forget-password' && location.pathname !== '/terms-of-services' && location.pathname !== '/privacy-policy') {
    return <Navigate to='/student-login' replace />
  }

  return (
    <div>
      <Navbar />
      <ToastContainer />
      <ErrorBoundary FallbackComponent={ErrorFallBack} onReset={() => window.location.reload()}>
        <Suspense fallback={<Loader />}>
          <Routes>
            {auth.role === 'student' && (
              <>
                <Route path='/' element={<Home/>} />
                <Route path='/courses' element={<CoursesList/>} />
                <Route path='/course-detail/:id' element={<CourseDetail/>} />
                <Route path='/my-enrollments' element={<MyEnrollments/>} />
                <Route path='/enrollment-detail/:id' element={<EnrollmentDetail/>} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/about' element={<About />} />
                <Route path='/verify-email' element={<VerifyStudentEmail />} />
                <Route path='/verify' element={<Verify />} />
              </>
            )}
            <Route path='/student-login' element={auth.status === 'authenticated' ? <Navigate to='/' replace /> : <Login/>} />
            <Route path='/student-forget-password' element={<StudentForgetPassword />} />
            <Route path='/terms-of-services' element={<TermsOfServices />} />
            <Route path='/privacy-policy' element={<PrivacyPolicy />} />
            <Route path='*' element={<NotFound/>} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
        <Footer />
    </div>
  )
}

export default App
