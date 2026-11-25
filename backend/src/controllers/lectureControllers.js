import mongoose from "mongoose";
import { Chapter } from "../models/chapterModel.js";
import { Course } from "../models/courseModel.js";
import { Lecture } from "../models/lectureModel.js";
import { v2 as cloudinary } from 'cloudinary';
import { uploadVideoOnCloundinary } from "../utils/cloudinary.js";
import { Enrollment } from "../models/enrollmentModel.js";

// Educator can create new lecture
const createLecture = async (req, res) => {
    try {
        const { title, duration, isPreview } = req.body;
        if (!title || !duration) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        if (duration !== undefined && duration < 0) {
            return res.status(400).json({success:false, message:"Duration cannot be negative"});
        }

        const videoPath = req.file ? req.file.path : null;
        if (!videoPath) {
            return res.status(400).json({ success: false, message: "Video is required" });
        }

        const chapterId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(chapterId)) {
            return res.status(400).json({success:false, message: "Invalid chapter id"});
        }
        
        const chapter = await Chapter.findById(chapterId);
        if (!chapter) {
            return res.status(404).json({ success: false, message: "Chapter not found" });
        }

        if (req.educator._id.toString() !== chapter.educatorId.toString()){
            return res.status(403).json({ success: false, message: "You are not authorized to create a lecture in this chapter" });
        }

        
        const result = await uploadVideoOnCloundinary(videoPath);
        if (!result) {
            return res.status(500).json({ success: false, message: "Video upload failed" });
        }

        const lecture = await Lecture.create({
            chapterId,
            courseId: chapter.courseId,
            title,
            duration,
            video: result.secure_url,
            publicId: result.public_id,
            isPreview
        });

        return res.status(201).json({ success: true, message: "Lecture created successfully", lecture });
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
        console.log("Error from backend for add lecture", error);
    }
}

// Educator and Student can get all lectures of a chapter
const chapterAllLectures = async (req, res) => {
    try {
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }
        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({success:false, message: "Course not found"});
        }
        const lectures = await Lecture.find({courseId: id}).sort({createdAt: 1});
        return res.status(200).json({success:true, lectures});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Student can find the lecture and its video
const fetchLecture = async (req, res) => {
    try {
        const { courseId, lectureId } = req.query;

        // checking if student is enrolled in the course
        const isStudentEnrolled = await Enrollment.findOne({studentId: req.student._id, courseId: courseId});
        if (!isStudentEnrolled) {
            return res.status(403).json({success:false, message: "You are not enrolled in this course"});
        }

        // checking is the lecture is exists or not
        if(!mongoose.Types.ObjectId.isValid(lectureId)){
            return res.status(400).json({success:false, message: "Invalid lecture id"});
        }
        const lecture = await Lecture.findById(lectureId);
        if (!lecture) {
            return res.status(404).json({success:false, message: "Lecture not found"});
        }

        if(lecture.courseId.toString() !== courseId){
            return res.status(400).json({success:false, message: "Lecture does not belong to this course."});
        }

        const videoUrl = cloudinary.url(lecture.publicId,
            {
                resource_type: "video",
                type: "authenticated",
                sign_url: true
            }
        );

        return res.status(200).json({success:true, videoUrl});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can update a lecture
const updateLecture = async (req, res) => {
    try {
        const { title, duration, isPreview } = req.body;
        const videoPath = req.file ? req.file.path : null;

        if (duration !== undefined && duration < 0) {
            return res.status(400).json({success:false, message:"Duration cannot be negative"});
        }

        const lectureId = req.params.id;
        
        if(!mongoose.Types.ObjectId.isValid(lectureId)){
            return res.status(400).json({success:false, message: "Invalid lecture id"});
        }

        const lecture = await Lecture.findById(lectureId).populate("courseId");
        if (!lecture) {
            return res.status(404).json({ success: false, message: "Lecture not found" });
        }

        const course = await Course.findById(lecture.courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if (req.educator._id.toString() !== course.educatorId.toString()){
            return res.status(403).json({ success: false, message: "You are not authorized to update this lecture in this chapter" });
        }

        let oldPublicId = null;
        if (videoPath) {
            oldPublicId = lecture.publicId;
            const result = await uploadVideoOnCloundinary(videoPath);
            if (!result) {
                return res.status(500).json({ success: false, message: "Video upload failed" });
            }
            lecture.video = result.secure_url;
            lecture.publicId = result.public_id;
        }

        if(title) lecture.title = title;
        if(duration !== undefined) lecture.duration = duration;
        if (isPreview !== undefined) lecture.isPreview = isPreview;
        
        const updatedLecture = await lecture.save();
        if (oldPublicId) {
            await cloudinary.uploader.destroy(oldPublicId);
        }
        return res.status(200).json({success:true, message: "Lecture updated successfully", updatedLecture});
        
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can delete a lecture
const deleteLecture = async (req, res) => {
    try {
        const lectureId = req.params.id;

        if(!mongoose.Types.ObjectId.isValid(lectureId)){
            return res.status(400).json({ success: false, message: "Lecture id invalid" });
        }

        const lecture = await Lecture.findById(lectureId).populate("courseId");
        if (!lecture) {
            return res.status(404).json({ success: false, message: "Lecture not found" });
        }

        const course = await Course.findById(lecture.courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if(req.educator._id.toString() !== course.educatorId.toString()){
            return res.status(403).json({ success: false, message: "You are not authorized to delete this lecture in this chapter" });
        }

        if (lecture) {
            const result = await cloudinary.uploader.destroy(lecture.publicId);
            if (result.result !== "ok" && result.result !== "not found") {
                return res.status(500).json({ success: false, message: "Thumbnail delete failed!" });
            }
        }

        await lecture.deleteOne();
        return res.status(200).json({success:true, message: "Lecture deleted successfully"});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

export {
    createLecture, chapterAllLectures, fetchLecture, updateLecture, deleteLecture
}