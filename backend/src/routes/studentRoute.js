import { Router } from "express";
import passport from "passport";
import studentAuth from '../middlewares/studentAuth.js'
import {
    deleteAccount, getProfile, handleGithubCallback, handleGoogleCallback, resetPassword,
    sendContactMessage, sendResetPasswordOtp, sendVerifyEmailOtp, studentLogin, studentLogout, studentRegistration,
    studentVerify, updateProfile, verifyEmailOtp, verifyResetPasswordOtp
} from "../controllers/studentControllers.js";
import { allCourses } from "../controllers/courseControllers.js";
import { courseAllChapters } from "../controllers/chapterControllers.js";
import { chapterAllLectures, fetchLecture } from "../controllers/lectureControllers.js";
import upload from "../middlewares/multer.js";
import { addRating, courseRating, deleteRating, studentRatingOnCourse } from "../controllers/ratingControllers.js";
import {
    createEnrollment, enrolledCourses, markLectureAsCompleted, studentEnrollmentsInCourse,
    verifyStripePayment
} from "../controllers/enrollmentControllers.js";

const studentRouter = Router();

studentRouter.route('/register').post(studentRegistration);
studentRouter.route('/login').post(studentLogin);
studentRouter.route('/verify').get(studentAuth, studentVerify);
studentRouter.route('/logout').post(studentLogout);

studentRouter.route('/profile').get(studentAuth, getProfile);
studentRouter.route('/update-profile').patch(studentAuth, upload.single("avatar"), updateProfile);
studentRouter.route('/delete-account').delete(studentAuth, deleteAccount);

studentRouter.route('/send-verify-email-otp').get(studentAuth, sendVerifyEmailOtp);
studentRouter.route('/verify-email-otp').post(studentAuth, verifyEmailOtp);
studentRouter.route('/send-reset-password-otp').post(sendResetPasswordOtp);
studentRouter.route('/verify-reset-password-otp').post(verifyResetPasswordOtp);
studentRouter.route('/reset-password').post(resetPassword);

studentRouter.route("/send-contact-message").post(studentAuth, sendContactMessage);

// Google and GitHub authentication routes (for production, without state parameter)
studentRouter.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
studentRouter.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

// Callback routes for Google and GitHub authentication
studentRouter.get('/google/callback', passport.authenticate('google', { session: false}), handleGoogleCallback);
studentRouter.get('/github/callback', passport.authenticate('github', { session: false }), handleGithubCallback);

studentRouter.route('/courses').get(studentAuth, allCourses);
studentRouter.route('/course-all-chapters/:id').get(studentAuth, courseAllChapters);
studentRouter.route('/chapter-all-lectures/:id').get(studentAuth, chapterAllLectures);
studentRouter.route('/fetch-lecture-video').get(studentAuth, fetchLecture);

studentRouter.route('/course-total-enrollments/:id').get(studentAuth, studentEnrollmentsInCourse);
studentRouter.route('/lecture-completed/:courseId/:lectureId').post(studentAuth, markLectureAsCompleted);

studentRouter.route('/course-rating/:id').get(studentAuth, courseRating);
studentRouter.route('/student-rating-on-course/:courseId').post(studentAuth, studentRatingOnCourse);
studentRouter.route('/add-rating/:courseId').post(studentAuth, addRating);
studentRouter.route('/delete-rating/:ratingId').post(studentAuth, deleteRating);

studentRouter.route('/create-enrollment/:id').post(studentAuth, createEnrollment);
studentRouter.route('/verify-stripe-payment').post(studentAuth, verifyStripePayment);
studentRouter.route('/all-enrollments').get(studentAuth, enrolledCourses);

export default studentRouter;