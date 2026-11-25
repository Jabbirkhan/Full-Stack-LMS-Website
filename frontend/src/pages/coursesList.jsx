import { useContext, useMemo, useState, useEffect } from 'react'
import { Context } from '../context/context';
import { Link, useSearchParams } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { debounce } from 'lodash';
import Pagination from '../components/pagination';
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance.js';
import Loader from '../components/loader.jsx';

const CoursesList = () => {
  const { currency, auth } = useContext(Context);

  const [searchParams] = useSearchParams();
  const heroSearch = searchParams.get('search') || '';

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [courses, setCourses] = useState([]);
  const [totalCourses, setTotalCourses] = useState([]);

  const [search, setSearch] = useState(heroSearch);
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [language, setLanguage] = useState('');
  const [sortBy, setSortBy] = useState('Relevent');

  const [searchInput, setSearchInput] = useState(heroSearch);

  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [languages, setLanguages] = useState([]);

  // const categories = useMemo(() => [...new Set(allCourses.map((course) => course.category))], [courses]);
  // const levels = useMemo(() => [...new Set(allCourses.map((course) => course.level))], [courses]);
  // const languages = useMemo(() => [...new Set(allCourses.map((course) => course.language))], [courses]);

  // const handleSearch = useMemo(()=> 
  //   debounce((text) => {
  //     setSearchInput(text)
  //   }, 1000), 
  //   []
  // )

  const handleSearch = useMemo(() => {
    return debounce((text) => {
      setSearch(text)
      setPage(1);
    }, 500)
  }, [])

  useEffect(() => {
    return () => {
      handleSearch.cancel();
    }
  }, [handleSearch]);

  // const applyFilter = () => {
  //   let filterCourses = searchInput || category || level || language ? [...allCourses] : [...courses];

  //   if (searchInput !== '') { // if search input is not empty
  //     filterCourses = filterCourses.filter((course) => course.title.toLowerCase().includes(searchInput.toLowerCase())); // filter courses by search input
  //   }

  //   if (category !== '') { // if category is not empty
  //     filterCourses = filterCourses.filter((course) => course.category === category); // filter courses by category
  //   }

  //   if (level !== '') { // if level is not empty
  //     filterCourses = filterCourses.filter((course) => course.level === level); // filter courses by level
  //   }

  //   if (language !== '') { // if language is not empty
  //     filterCourses = filterCourses.filter((course) => course.language === language); // filter courses by language
  //   }

  //   setFilterdCourses(filterCourses)
  // }

  // const sortCourses = () => {
  //   let sortedCourses = [...filteredCourses];
  //   if (sortBy === 'Low-High') {
  //     sortedCourses.sort((a, b) => a.price - b.price);
  //   }
  //   if (sortBy === 'High-Low') {
  //     sortedCourses.sort((a, b) => b.price - a.price);
  //   }
  //   setFilterdCourses(sortedCourses);
  // }

  // useEffect(() => {
  //   applyFilter();
  // }, [searchInput, category, level, language, allCourses, search]);

  // useEffect(() => {
  //   sortCourses();
  // }, [sortBy]);

  useEffect(() => {
    setSearch(heroSearch);
    setSearchInput(heroSearch);
  }, [heroSearch]);

  const [loader, setLoader] = useState(false);

  const fetchAllCourses = async (page) => {
    try {
      setLoader(true);

      const params = new URLSearchParams();

      params.append('page', page);
      params.append('limit', 12);

      if (search) {
        params.append('search', searchInput);
      }
      if (category) {
        params.append('category', category);
      }
      if (level) {
        params.append('level', level);
      }
      if (language) {
        params.append('language', language);
      }
      if (sortBy) {
        params.append('sortBy', sortBy);
      }

      const response = await axiosInstance.get(`/api/v1/student/courses?${params.toString()}`);
      if (response.data.success) {
        setCourses(response.data.courses);
        setTotalCourses(response.data.totalCourses);
        setTotalPages(response.data.totalPages);
        setPage(response.data.currentPage);
        setCategories(response.data.categories);
        setLevels(response.data.levels);
        setLanguages(response.data.languages);
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoader(false);
    }
  }

  useEffect(() => {
    if (auth.status === 'authenticated' && auth.role === 'student') {
      fetchAllCourses(page);
    }
  }, [auth, page, search, category, level, language, sortBy]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  if (courses.length === 0) {
    return <Loader />
    // return (
    //   <main className='min-h-screen w-full flex flex-col justify-center items-center'>
    //     <h2 className='text-3xl font-semibold text-primary-700'>No Course Found</h2>
    //     <p onClick={()=>window.location.reload()} className='text-blue-500 hover:text-underline my-2 cursor-pointer transition-all duration-200' >Refresh</p>
    //   </main>
    // )
  }

  if (loader) {
    return <Loader />
  }

  return (
    <main className='w-full min-h-screen px-2 sm:px-4 md:px-6 mt-15 pt-5 pb-10 bg-neutral-50'>

      <section className='max-w-6xl mx-auto flex justify-between items-center my-5'>
        <div className='flex flex-col gap-2'>
          <h2 className='text-3xl font-semibold'>All Courses</h2>
          <p className='text-lg font-medium'>Discover the path of your professional growth {totalCourses} courses.</p>
        </div>
        <div className='w-full max-w-md flex items-center gap-1 border border-neutral-200 bg-white rounded-md px-4 py-2 mt-3'>
          <FaSearch className='text-neutral-400' />
          <input type="text"
            value={searchInput}
            onChange={(e) => {
              handleSearch(e.target.value);
              setSearchInput(e.target.value);
            }} className='w-full outline-none' placeholder='Search course...' />
        </div>
      </section>

      <section className='max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2 mb-4 p-4 bg-white rounded-md'>

        <div className='flex flex-wrap items-center gap-4'>

          <button onClick={() => {
            setCategory('');
            setLevel('');
            setLanguage('');
          }}
            className={`border border-neutral-200 rounded-md px-4 py-2 cursor-pointer ${category === '' && level === '' && language === '' ? 'bg-primary-500 text-white' : 'bg-white text-neutral-800'}`}
          >
            All
          </button>

          <div>
            <select onChange={(e) => setCategory(e.target.value)} value={category} className='w-full outline-none border border-neutral-200 bg-white rounded-md px-4 py-2'>
              <option value="">Select Category</option>
              {categories.map((cat, index) => (
                <option value={cat} key={index}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <select onChange={(e) => setLevel(e.target.value)} value={level} className='w-full outline-none border border-neutral-200 bg-white rounded-md px-4 py-2'>
              <option value="">Select Level</option>
              {levels.map((lev, index) => (
                <option value={lev} key={index}>{lev}</option>
              ))}
            </select>
          </div>

          <div>
            <select onChange={(e) => setLanguage(e.target.value)} value={language} className='w-full outline-none border border-neutral-200 bg-white rounded-md px-4 py-2'>
              <option value="">Select Language</option>
              {languages.map((lang, index) => (
                <option value={lang} key={index}>{lang}</option>
              ))}
            </select>
          </div>

        </div>

        <div>
          <div>
            <select onChange={(e) => setSortBy(e.target.value)} value={sortBy} className='w-full outline-none border border-neutral-200 bg-white rounded-md px-4 py-2'>
              <option value="Relevent">Sort by: Relevent</option>
              <option value="High-Low">Sort by: High to Low</option>
              <option value="Low-High">Sort by: Low to High</option>
            </select>
          </div>
        </div>

      </section>

      <section>
        <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {
            courses.length > 0 ? (
              courses.map((course, index) => (
                <Link onClick={() => scrollToTop()} to={`/course-detail/${course._id}`}>
                  <article key={course.id} className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer">
                    {/* Image */}
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="space-y-4 p-5">
                      {/* Category + rating */}
                      <div className="flex items-center justify-between gap-3">
                        <span className='rounded-full px-3 py-1 text-xs font-bold text-primary-800 bg-primary-100'>
                          {course.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="line-clamp-1 text-lg font-bold text-neutral-900 transition-colors group-hover:text-primary-600">
                        {course.title}
                      </h3>

                      {/* Price */}
                      <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-extrabold text-neutral-900">
                            {currency}{Math.floor(course.price - (course.price * course.discount) / 100)}
                          </span>

                          <span className="text-sm text-neutral-400 line-through">
                            {currency}{course.price}
                          </span>
                        </div>

                        <span className="text-xs font-bold text-primary-600">
                          {course.discount} % OFF
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>  
              ))
            ) : (
              <div className='flex justify-center items-center'>
                <h2 className='text-3xl font-semibold text-primary-700'>No Course Found</h2>
              </div>
            )
          }
        </div>
      </section>

      <section>
        <Pagination
          totalPages={totalPages}
          page={page}
          setPage={setPage}
        />
      </section>

    </main>
  )
}

export default CoursesList
