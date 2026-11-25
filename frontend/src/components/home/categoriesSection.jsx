import { useContext, useMemo } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Context } from "../../context/context";
import { Link } from "react-router-dom";

const CategoriesSection = () => {

    const { allCourses } = useContext(Context);
    const courses = allCourses;

    const categories = useMemo(() => [...new Set(courses.map((course) => course.category))], [courses]);
    

  return (
    <section className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
              Explore Categories
            </h2>

            <p className="mt-2 text-sm text-neutral-500 sm:text-base">
              Browse through our specialized learning tracks
            </p>
          </div>

          <Link to="/courses" className="group flex w-fit items-center gap-2 text-sm font-bold text-secondary-600 transition-all hover:text-secondary-700 cursor-pointer">
            View All
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category, index) => {
            return (
              <div key={index} className="group cursor-pointer rounded-2xl border border-neutral-200 bg-white p-6 sm:py-10 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl">
                <h3 className="font-bold text-neutral-800">
                  {category}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;