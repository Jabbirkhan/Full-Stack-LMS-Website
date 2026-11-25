
import { useContext, useState } from "react";
import {
    FiMapPin,
    FiMail,
    FiPhone,
    FiClock,
    FiUser,
    FiSend,
    FiHeadphones,
    FiArrowRight,
    FiMessageCircle,
} from "react-icons/fi";
import { toast } from "react-toastify";
import { Context } from "../context/context";
import Loader from "../components/loader";
import axiosInstance from "../utils/axiosInstance.js";

const Contact = () => {
    const { auth, navigate } = useContext(Context);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const [loader, setLoader] = useState(false);

    const sendContactMessage = async (e) => {
        e.preventDefault();
        try {
            if (auth.status !== 'authenticated' || auth.role !== 'student') {
                return navigate('/student-login');
            }

            setLoader(true);
            const response = await axiosInstance.post(`/api/v1/student/send-contact-message`, { name, email, subject, message });
            if (response.data.success) {
                toast.success(response.data.message);
            }

        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoader(false);
        }
    }

    if (loader) {
        return <Loader />
    }

    return (
        <main className="min-h-screen bg-white text-slate-800">
            {/* Hero Section */}
            <section className="overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:px-12">
                    <div>
                        <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                            Get In Touch
                        </span>

                        <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                            We'd Love to{" "}
                            <span className="bg-linear-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                                Hear From You
                            </span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
                            Have a question, suggestion, or need support? We're here to
                            help. Reach out to us and we'll get back to you as soon as
                            possible.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <div className="flex -space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-indigo-600">
                                    <FiUser />
                                </div>
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-blue-600">
                                    <FiMessageCircle />
                                </div>
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-emerald-100 text-emerald-600">
                                    <FiHeadphones />
                                </div>
                            </div>
                            <p className="text-sm text-slate-500">
                                <span className="font-semibold text-slate-800">
                                    We're here for you
                                </span>
                                <br />
                                Friendly support, every step of the way.
                            </p>
                        </div>
                    </div>

                    {/* Decorative Illustration */}
                    <div className="relative mx-auto flex w-full max-w-lg items-center justify-center py-8">
                        <div className="absolute h-64 w-64 rounded-full bg-indigo-100/70 blur-3xl sm:h-80 sm:w-80" />

                        <div className="relative w-full rounded-4xl border border-white/80 bg-white/70 p-7 shadow-xl shadow-indigo-100/60 backdrop-blur-sm sm:p-10">
                            <div className="absolute -right-3 -top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-white shadow-lg shadow-emerald-200/70">
                                <FiMessageCircle size={26} />
                            </div>

                            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-200">
                                <FiMail size={38} />
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="h-3 w-3/4 rounded-full bg-indigo-100" />
                                <div className="h-3 w-full rounded-full bg-slate-100" />
                                <div className="h-3 w-5/6 rounded-full bg-slate-100" />
                            </div>

                            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-indigo-50 p-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                                    <FiHeadphones size={24} />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800">
                                        We're listening
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Your questions matter to us.
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-5 -left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-lg shadow-amber-200/70">
                                <FiPhone size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Contact Information */}
                    <div className="lg:col-span-4">
                        <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                            Contact Information
                        </span>

                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                            Let's connect
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Choose the most convenient way to reach our team. We're happy
                            to help with your learning journey.
                        </p>

                        <div className="mt-7 space-y-4">
                            {/* Location */}
                            <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-100/50">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                    <FiMapPin size={23} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        Our Location
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        123 Learning Street, Tech City
                                        <br />
                                        Karachi, Pakistan - 74000
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg hover:shadow-emerald-100/50">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white">
                                    <FiMail size={23} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Email Us</h3>
                                    <a
                                        href="mailto:support@learnhub.com"
                                        className="mt-2 block text-sm leading-6 text-slate-500 transition hover:text-indigo-600"
                                    >
                                        support@learnhub.com
                                    </a>
                                    <a
                                        href="mailto:hello@learnhub.com"
                                        className="block text-sm leading-6 text-slate-500 transition hover:text-indigo-600"
                                    >
                                        hello@learnhub.com
                                    </a>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-lg hover:shadow-violet-100/50">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                                    <FiPhone size={23} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Call Us</h3>
                                    <a
                                        href="tel:+923001234567"
                                        className="mt-2 block text-sm leading-6 text-slate-500 hover:text-indigo-600"
                                    >
                                        +92 300 123 4567
                                    </a>
                                    <a
                                        href="tel:+922112345678"
                                        className="block text-sm leading-6 text-slate-500 hover:text-indigo-600"
                                    >
                                        +92 21 1234 5678
                                    </a>
                                </div>
                            </div>

                            {/* Working Hours */}
                            <div className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-100 hover:shadow-lg hover:shadow-amber-100/50">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
                                    <FiClock size={23} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        Working Hours
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        Monday - Friday: 9:00 AM - 6:00 PM
                                        <br />
                                        Saturday - Sunday: 10:00 AM - 4:00 PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-8">
                        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100/70 sm:p-8 lg:p-10">
                            <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                                Send Us a Message
                            </span>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                Let's Talk{" "}
                                <span className="bg-linear-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                                    About Your Goals
                                </span>
                            </h2>

                            <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">
                                Fill out the form below and we'll get back to you as soon as
                                possible.
                            </p>

                            {/* Submit a message */}
                            <form onSubmit={sendContactMessage} className="mt-8 space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Your Name
                                        </label>
                                        <div className="relative">
                                            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                onChange={(e) => setName(e.target.value)} value={name}
                                                placeholder="John Doe"
                                                autoComplete="name"
                                                required
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-indigo-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Your Email
                                        </label>
                                        <div className="relative">
                                            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                onChange={(e) => setEmail(e.target.value)} value={email}
                                                placeholder="john@example.com"
                                                autoComplete="email"
                                                required
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-indigo-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        id="subject"
                                        name="subject"
                                        type="text"
                                        onChange={(e) => setSubject(e.target.value)} value={subject}
                                        placeholder="How can we help you?"
                                        required
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-indigo-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Your Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        onChange={(e) => setMessage(e.target.value)} value={message}
                                        placeholder="Tell us a little about your question..."
                                        required
                                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-indigo-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-indigo-200/60 transition duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl hover:shadow-indigo-200/70 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                                >
                                    <FiSend className="transition-transform duration-300 group-hover:translate-x-1" />
                                    Send Message
                                </button>

                                <p className="text-center text-xs leading-5 text-slate-400">
                                    Your information will only be used to respond to your
                                    inquiry.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Immediate Support Banner */}
                <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-indigo-100 bg-linear-to-r from-blue-50 via-indigo-50 to-violet-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="flex items-center gap-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm shadow-indigo-100">
                            <FiHeadphones size={29} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">
                                Need Immediate Help?
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Our support team is available to assist you with any
                                questions.
                            </p>
                        </div>
                    </div>

                    <a
                        href="mailto:support@learnhub.com"
                        className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full border border-indigo-400 bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white sm:self-center"
                    >
                        Contact Support
                        <FiArrowRight size={17} />
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Contact;
