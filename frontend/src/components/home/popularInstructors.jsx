
const PopularInstructors = () => {
  return (
    <section className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            Popular Instructors
          </h2>

          <p className="mt-2 text-sm text-neutral-500 sm:text-base">
            Learn from those who have built the tools you use
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {instructors.map((instructor) => (
            <div
              key={instructor.name}
              className="group cursor-pointer text-center"
            >
              <div className="mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full ring-4 ring-transparent transition-all duration-300 group-hover:ring-primary-200 sm:h-36 sm:w-36 md:h-40 md:w-40">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="font-bold text-neutral-900">
                {instructor.name}
              </h3>

              <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
                {instructor.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularInstructors