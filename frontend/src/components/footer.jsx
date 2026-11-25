import React from 'react'
import { useLocation } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {

  const location = useLocation();
  if (location.pathname === '/student-login' || location.pathname === '/student-forget-password' || location.pathname === '/verify-email' || location.pathname === '/terms-of-services' || location.pathname === '/privacy-policy') {
    return null;
  }

  return (
    <footer className="border-t border-primary-200 bg-white">
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-12 px-6 py-10">

        <div>
          <h2 className="text-3xl font-bold text-primary-600">
            CourseHub
          </h2>
          <p className="mt-5 text-base text-neutral-500">
             Empowering learner worldwide through quality content and expert mentorship.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-xl font-semibold text-primary-500">
            Quick Links
          </h3>
          <ul className="space-y-3 text-neutral-400">
            <li>
              <a href="#" className="transition hover:text-primary-400">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-primary-400">
                Courses
              </a>
            </li>
            <li>
              <a href="/about" className="transition hover:text-primary-400">
                About
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xl font-semibold text-primary-500">
            Support
          </h3>
          <ul className="space-y-3 text-neutral-400">
            <li>
              <a href="/contact" className="transition hover:text-primary-400">
                Contact
              </a>
            </li>
            <li>
              <a href="/privacy-policy" className="transition hover:text-primary-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms-of-services" className="transition hover:text-primary-400">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-primary-400">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xl font-semibold text-primary-500">
            Follow Us
          </h3>

          <div className="flex gap-4">
            <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-600 text-primary-600 transition hover:bg-primary-600 hover:text-white">
              <FaFacebookF />
            </button>

            <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-600 text-primary-600 transition hover:bg-primary-600 hover:text-white">
              <FaInstagram />
            </button>

            <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-600 text-primary-600 transition hover:bg-primary-600 hover:text-white">
              <FaTwitter />
            </button>

            <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-600 text-primary-600 transition hover:bg-primary-600 hover:text-white">
              <FaLinkedinIn />
            </button>
          </div>
        </div>

      </div>

      <div className="border-t border-primary-200 py-2 text-center text-neutral-500">
        © 2026 CourseHub. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
