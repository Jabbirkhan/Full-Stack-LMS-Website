
import {
  FiBookOpen,
  FiTarget,
  FiEye,
  FiUsers,
  FiAward,
  FiGlobe,
  FiTrendingUp,
  FiHeart,
  FiCheckCircle,
  FiArrowRight,
  FiPlayCircle,
  FiLayers,
  FiZap,
    FiShield,
} from "react-icons/fi";

const About = () => {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              <FiBookOpen size={16} />
              About Our Platform
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Learning Today,
              <span className="mt-2 block bg-linear-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Leading Tomorrow.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              We believe education should be accessible, engaging, and
              empowering. Our platform helps learners discover new skills,
              learn from expert instructors, and take the next step toward
              their goals.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore Courses
                <FiArrowRight size={18} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {/* <FiMessageCircleFallback /> */}
                Contact Us
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-emerald-500" size={17} />
                Learn at your own pace
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-emerald-500" size={17} />
                Build real-world skills
              </span>
            </div>
          </div>

          {/* Learning Illustration */}
          <div className="relative mx-auto w-full max-w-lg py-6">
            <div className="absolute inset-10 rounded-full bg-indigo-200/50 blur-3xl" />

            <div className="relative rounded-4xl border border-white bg-white/80 p-5 shadow-2xl shadow-indigo-100/70 backdrop-blur sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Your learning journey
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Grow Every Day
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                  <FiTrendingUp size={25} />
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-linear-to-br from-indigo-600 to-blue-500 p-6 text-white sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                    <FiBookOpen size={29} />
                  </div>
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                    Keep Growing
                  </span>
                </div>
                <h4 className="mt-6 text-2xl font-bold">
                  Knowledge opens doors.
                </h4>
                <p className="mt-2 max-w-xs text-sm leading-6 text-indigo-100">
                  Every new skill brings you closer to your next opportunity.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full w-3/5 rounded-full bg-white" />
                  </div>
                  <FiZap size={19} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FiAward size={22} />
                  </div>
                  <p className="mt-3 font-semibold text-slate-800">
                    Learn New Skills
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Build your expertise
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <FiTarget size={22} />
                  </div>
                  <p className="mt-3 font-semibold text-slate-800">
                    Reach Your Goals
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Turn plans into progress
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-white shadow-lg shadow-emerald-200 sm:-right-5">
              <FiAward size={27} />
            </div>

            <div className="absolute -bottom-2 -left-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-lg shadow-amber-200 sm:-left-5">
              <FiHeart size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Who We Are
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Education That Moves
            <span className="text-indigo-600"> You Forward</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-600">
            We are building a learning experience designed around the needs
            of modern learners. From exploring new interests to developing
            career-focused skills, our platform brings learning resources
            together in one convenient place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-2xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/50">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
              <FiBookOpen size={27} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Quality Learning
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Explore structured courses and useful learning materials
              designed to make complex topics easier to understand.
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-100/50">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white">
              <FiUsers size={27} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Learner Focused
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Learn in a flexible environment that supports different goals,
              schedules, and stages of professional development.
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-100 hover:shadow-xl hover:shadow-amber-100/50 sm:col-span-2 lg:col-span-1">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
              <FiTrendingUp size={27} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-900">
              Continuous Growth
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Develop practical knowledge, strengthen your abilities, and
              keep moving toward your personal and career ambitions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-linear-to-br from-blue-50 via-indigo-50/50 to-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:px-12">
          <div className="rounded-3xl border border-white bg-white p-7 shadow-sm shadow-indigo-100/70 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <FiTarget size={28} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Our Mission
            </h2>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our mission is to make learning more accessible, engaging,
              and meaningful by providing learners with educational
              resources that help them gain knowledge and develop valuable
              skills.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-indigo-600">
              <FiCheckCircle size={18} />
              Empower every learner
            </div>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-linear-to-br from-indigo-600 to-blue-600 p-7 text-white shadow-xl shadow-indigo-200/50 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <FiEye size={28} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">Our Vision</h2>

            <p className="mt-4 text-base leading-8 text-indigo-100">
              Our vision is to create a world where people can pursue
              knowledge, discover opportunities, and continue learning
              throughout their lives, regardless of where they begin.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
              <FiGlobe size={18} />
              A future powered by learning
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            What Guides Us
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            The principles behind how we design learning experiences and
            support our learners.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 p-6 transition hover:border-indigo-200 hover:bg-indigo-50/50">
            <FiHeart className="text-indigo-600" size={28} />
            <h3 className="mt-5 font-bold text-slate-900">Learners First</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Put learner needs and educational outcomes at the center of
              every experience.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 p-6 transition hover:border-emerald-200 hover:bg-emerald-50/50">
            <FiShield className="text-emerald-600" size={28} />
            <h3 className="mt-5 font-bold text-slate-900">Trust & Integrity</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Build a dependable learning environment with responsible
              practices and clear communication.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 p-6 transition hover:border-amber-200 hover:bg-amber-50/50">
            <FiZap className="text-amber-600" size={28} />
            <h3 className="mt-5 font-bold text-slate-900">Keep Improving</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Embrace curiosity, new ideas, and continuous improvement in
              the way we learn and teach.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 p-6 transition hover:border-violet-200 hover:bg-violet-50/50">
            <FiLayers className="text-violet-600" size={28} />
            <h3 className="mt-5 font-bold text-slate-900">Accessibility</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Strive to make educational resources easier to discover and
              access for diverse learners.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-5 pb-16 sm:px-8 md:pb-20 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 via-indigo-600 to-blue-600 px-6 py-12 text-center shadow-xl shadow-indigo-200/50 sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-300/20 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <FiPlayCircle size={30} />
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Your Next Chapter Starts Here
            </h2>

            <p className="mt-4 text-base leading-7 text-indigo-100">
              Discover new subjects, build valuable skills, and take the
              next step in your learning journey.
            </p>

            <a
              href="/courses"
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              Start Exploring
              <FiArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
