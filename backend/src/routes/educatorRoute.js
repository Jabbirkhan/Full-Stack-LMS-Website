import { Router } from "express";
import upload from "../middlewares/multer.js";
import educatorAuth from "../middlewares/educatorAuth.js";
import {
    educatorRegister, educatorLogin, educatorVerify, educatorLogout, educatorProfile, updateEducatorProfile,
    sendResetPasswordOtp, verifyResetPasswordOtp, deleteAccount,
    resetPassword
} from "../controllers/educatorControllers.js";
import { createCourse, deleteCourse, educatorAllCourses, updateCourse } from "../controllers/courseControllers.js";
import { courseAllChapters, createChapter, deleteChapter, updateChapter } from "../controllers/chapterControllers.js";
import { chapterAllLectures, createLecture, deleteLecture, updateLecture } from "../controllers/lectureControllers.js";
import { courseRating } from "../controllers/ratingControllers.js";
import { studentEnrollmentsInAllCourses, studentEnrollmentsInCourse } from "../controllers/enrollmentControllers.js";

const educatorRouter = Router();

educatorRouter.route('/register').post(educatorRegister);
educatorRouter.route('/login').post(educatorLogin);
educatorRouter.route('/verify').get(educatorAuth, educatorVerify);
educatorRouter.route('/logout').post(educatorLogout);

educatorRouter.route('/profile').get(educatorAuth, educatorProfile);
educatorRouter.route('/update-profile').patch(educatorAuth, upload.single("avatar"), updateEducatorProfile);
educatorRouter.route('/delete-account').delete(educatorAuth, deleteAccount);

educatorRouter.route('/send-reset-password-otp').post(sendResetPasswordOtp);
educatorRouter.route('/verify-reset-password-otp').post(verifyResetPasswordOtp);
educatorRouter.route('/reset-password').post(resetPassword);

educatorRouter.route('/add-course').post(educatorAuth, upload.single("thumbnail"), createCourse);
educatorRouter.route('/educator-all-courses').get(educatorAuth, educatorAllCourses);
educatorRouter.route('/update-course/:id').patch(educatorAuth, upload.single("thumbnail"), updateCourse);
educatorRouter.route('/delete-course/:id').delete(educatorAuth, deleteCourse);

educatorRouter.route('/course-rating/:id').get(educatorAuth, courseRating);
educatorRouter.route('/course-total-enrollments/:id').get(educatorAuth, studentEnrollmentsInCourse);
educatorRouter.route('/all-enrollments').get(educatorAuth, studentEnrollmentsInAllCourses);

educatorRouter.route('/add-chapter/:id').post(educatorAuth, createChapter);
educatorRouter.route('/course-all-chapters/:id').get(educatorAuth, courseAllChapters);
educatorRouter.route('/update-chapter/:id').patch(educatorAuth, updateChapter);
educatorRouter.route('/delete-chapter/:id').delete(educatorAuth, deleteChapter);

educatorRouter.route('/add-lecture/:id').post(educatorAuth, upload.single("video"), createLecture);
educatorRouter.route('/chapter-all-lectures/:id').get(educatorAuth, chapterAllLectures);
educatorRouter.route('/update-lecture/:id').patch(educatorAuth, updateLecture);
educatorRouter.route('/delete-lecture/:id').delete(educatorAuth, deleteLecture);

export default educatorRouter;