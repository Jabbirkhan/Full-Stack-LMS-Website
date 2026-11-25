import { FaQuoteLeft, FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section className="bg-neutral-50 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-2xl font-bold text-neutral-900 sm:text-3xl">
          What Our Students Say
        </h2>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Main testimonial */}
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm md:col-span-8 md:flex-row md:p-8">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full bg-primary-50">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZz9uSDYTbKllcZDHDEE0rBs6NbsckQOAaKpgpGaCjacv7nugWhitZdkVruvyDif2OXh_l6gIdvdG8t2ETaEosg003-_H1oouB5WKtbYJRJDRN0rTjf3fgoF2L_AYVVMjm6SHAiHx6Dfu-TrZto2qGHvMswvjO5ZDwnfb_SHwhfX3cY0VJINEDqiahGT3FHGH8iMNTxkswyyJA56Mnp-h3XFs5U8ysK_QVg-7K5zF1KFPMtN-5V-jFY7xQBq5NQMZmiIwFC9grZ9k"
                alt="Alex Thompson"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <div className="mb-3 flex gap-1 text-tertiary-500">
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} className="text-sm" />
                ))}
              </div>

              <p className="mb-4 text-base italic leading-7 text-neutral-700 sm:text-lg">
                "The JavaScript course by Jabbir Khan completely changed my
                career trajectory. Within three months of finishing, I landed
                a role as a Junior Dev. The curriculum is incredibly
                practical."
              </p>

              <h4 className="text-sm font-bold text-primary-600">
                Alex Thompson — Software Engineer
              </h4>
            </div>
          </div>

          {/* Secondary testimonial */}
          <div className="flex flex-col justify-between rounded-2xl bg-secondary-600 p-6 text-white md:col-span-4 md:p-8">
            <FaQuoteLeft className="text-4xl text-secondary-300" />

            <p className="my-8 text-base leading-7">
              "Finding mentors who actually work in the industry is rare.
              CourseHub makes it easy and affordable."
            </p>

            <div>
              <h4 className="text-sm font-bold">Liam O'Brien</h4>

              <p className="mt-1 text-xs text-secondary-200">
                UX Design Student
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials