import { useState } from "react";
import { FaSearch, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const trimedSearch = search.trim();

    if(!trimedSearch){
      navigate('/courses');
      return
    }

    navigate(`/courses?search=${encodeURIComponent(trimedSearch)}`);
  };

  return (
    <section className="relative h-[calc(100vh-60px)] flex items-center justify-center overflow-hidden bg-linear-gradient-to-br from-primary-50 via-white to-secondary-50 px-4 py-20">
      
          {/* Decorative background */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary-200/90 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-secondary-200/90 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        {/* Trust badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700">
          <FaCheckCircle className="text-primary-600" />
          Trusted by 50,000+ ambitious learners
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl">
          Learn Skills That{" "}
          <span className="italic text-primary-600">Shape</span> Your Future
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
          Master industry-standard tools and concepts with world-class mentors
          through our curated educational paths.
        </p>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-10 w-full max-w-2xl"
        >
          <div className="flex items-center rounded-full border border-neutral-200 bg-white p-2 shadow-xl shadow-neutral-200/50 transition-all duration-300 focus-within:ring-4 focus-within:ring-primary-100">
            <FaSearch className="ml-4 shrink-0 text-neutral-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="What do you want to learn today?"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-400 sm:text-base"
            />

            <button
              type="submit"
              className="rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-700 active:scale-95 sm:px-8 cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        {/* Small supporting text */}
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
          <span>✓ Expert instructors</span>
          <span>✓ Practical projects</span>
          <span>✓ Learn at your pace</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;