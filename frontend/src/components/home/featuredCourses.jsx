import { FaStar } from "react-icons/fa";
import { useContext } from "react";
import { Context } from "../../context/context";
import { Link } from "react-router-dom";

const FeaturedCourses = () => {

    const { allCourses, currency } = useContext(Context);
    const featuredCourses = allCourses.slice(0, 6);

    const scrollToTop = () => {
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
    };

    return (
        <section className="bg-neutral-50 px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
                        New Courses
                    </h2>

                    <p className="mt-2 text-sm text-neutral-500 sm:text-base">
                        Handpicked expertise from global leaders
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuredCourses.map((course) => (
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
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCourses;