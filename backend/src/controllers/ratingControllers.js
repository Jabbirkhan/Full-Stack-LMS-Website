import mongoose from "mongoose";
import { Course } from "../models/courseModel.js";
import { Enrollment } from "../models/enrollmentModel.js";
import { Rating } from "../models/ratingModel.js";

// Student can add rating on enrolled course
const addRating = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const { rating } = req.body;

        if (rating === undefined) {
            return res.status(400).json({success:false, message: "Rating is required"});
        }

        if (typeof rating !== "number" || rating < 1 || rating > 5) {
            return res.status(400).json({success:false, message: "Rating must be between 1 and 5"});
        }

        if(!mongoose.Types.ObjectId.isValid(courseId)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({success:false, message: "Course not found"});
        }

        const enrolledCourse = await Enrollment.findOne({
            studentId: req.student._id,
            courseId
        });
        if (!enrolledCourse) {
            return res.status(404).json({success:false, message: "You are not enrolled in this course"});
        }

        const ratingExist = await Rating.findOne({
            studentId: req.student._id,
            courseId
        });
        if (ratingExist) {
            return res.status(400).json({success:false, message: "You have already rated this course."});
        }

        const newRating = await Rating.create({
            studentId: req.student._id,
            courseId,
            enrollmentId: enrolledCourse._id,
            rating
        });

        return res.status(201).json({success:true, message: "Rating added successfully", rating: newRating});

    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

const courseRating = async (req, res) => {
    try {
        const courseId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ success: false, message: "Invalid course id" });
        }
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }
        const ratings = await Rating.find({courseId}).populate("studentId", "name avatar");
        return res.status(200).json({success: true, ratings});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

const studentRatingOnCourse = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const id = req.student._id;

        if(!mongoose.Types.ObjectId.isValid(courseId)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({success:false, message: "Course not found"});
        }

        const enrolledCourse = await Enrollment.findOne({
            studentId: id,
            courseId
        });

        if (!enrolledCourse) {
            return res.status(404).json({success:false, message: "You are not enrolled in this course"});
        }

        const studentRating = await Rating.findOne({
            studentId: id,
            courseId
        });

        return res.status(200).json({success: true, rating: studentRating});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Student can delete rating on a enrolled course
const deleteRating = async (req, res) => {
    try {
        const ratingId = req.params.ratingId;

        if(!mongoose.Types.ObjectId.isValid(ratingId)){
            return res.status(400).json({success:false, message: "Invalid rating id"});
        }

        const rating = await Rating.findById(ratingId);
        if (!rating) {
            return res.status(404).json({success:false, message: "Rating not found"});
        }

        if(req.student._id.toString() !== rating.studentId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to delete this rating"});
        }

        await rating.deleteOne();
        return res.status(200).json({success: true, message: "Rating deleted successfully"});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

export {
    addRating,
    courseRating,
    studentRatingOnCourse,
    deleteRating
}