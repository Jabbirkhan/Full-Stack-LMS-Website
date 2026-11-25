import React, { useContext, lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { Context } from './context/context';
import { ToastContainer } from 'react-toastify';
import Loader from './components/loader';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallBack from './components/errorBoundary';

const EducatorLogin = lazy(() => import('./pages/educatorPages/educatorLogin'));
const Educator = lazy(() => import('./pages/educatorPages/educator'));
const AddCourse = lazy(() => import('./pages/educatorPages/addCourse'));
const Enrollments = lazy(() => import('./pages/educatorPages/enrollments'));
const AllCourses = lazy(() => import('./pages/educatorPages/allCourses'));
const EducatorProfile = lazy(() => import('./pages/educatorPages/educatorProfile'));
const AddChapter = lazy(() => import('./pages/educatorPages/addChapter'));
const AddLecture = lazy(() => import('./pages/educatorPages/addLecture'));
const Detail = lazy(() => import('./pages/educatorPages/detail'));
const ForgetPassword = lazy(() => import('./pages/educatorPages/forgetPassword'));
const NotFound = lazy(() => import('./pages/notFound'));

const App = () => {

  const { auth } = useContext(Context);

  const location = useLocation();

  if (auth.status === 'checking') {
    return <Loader />
  }

  if (auth.status === 'unauthenticated' && location.pathname !== '/educator-login' && location.pathname !== '/forget-password') {
    return <Navigate to='/educator-login' replace />
  }

  return (
    <div>
      <ToastContainer />
      <ErrorBoundary FallbackComponent={ErrorFallBack} onReset={() => window.location.reload()}>
        <Suspense fallback={<Loader />}>
          <Routes>
            {auth.role === 'educator' && (
              <>
                <Route path='/' element={<Educator />} >
                  <Route index element={<AddCourse />} />
                  <Route path='add-chapter' element={<AddChapter />} />
                  <Route path='add-lecture' element={<AddLecture />} />
                  <Route path='all-courses' element={<AllCourses />} />
                  <Route path='detail/:id' element={<Detail />} />
                  <Route path='enrollments' element={<Enrollments />} />
                  <Route path='educator-profile' element={<EducatorProfile />} />
                </Route>
              </>
            )}
            
            <Route path='/educator-login' element={auth.status === 'authenticated' ? <Navigate to='/' replace /> : <EducatorLogin/>} />
            <Route path='/forget-password' element={<ForgetPassword />} />
            <Route path='*' element={<NotFound/>} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default App
