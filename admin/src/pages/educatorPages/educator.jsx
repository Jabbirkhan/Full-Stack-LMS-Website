import { Outlet } from 'react-router-dom'
import EducatorNavbar from '../../components/educatorComponents/educatorNavbar'
import EducatorSideBar from '../../components/educatorComponents/educatorSideBar'

const Educator = () => {
  return (
    <main className='w-full'>
      <EducatorNavbar />
      <div className='flex gap-2 mt-14'>
        {/* left side */}
        <div>
          <EducatorSideBar />
        </div>
        {/* right side */}
        <div className='flex-1 sm:ml-52'>
          <Outlet />
        </div>
      </div>
    </main>
  )
}

export default Educator
