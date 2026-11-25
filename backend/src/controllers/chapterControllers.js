import { Chapter } from "../models/chapterModel.js";
import { Course } from "../models/courseModel.js";
import mongoose from "mongoose";
import { Lecture } from "../models/lectureModel.js";

// Educator can create new chapter
const createChapter = async (req, res) => {
    try {
        const courseId = req.params.id;

        const { title } = req.body;
        if(!title){
            return res.status(400).json({success:false, message: "Title is required"});
        }
        if(!mongoose.Types.ObjectId.isValid(courseId)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }
        const course = await Course.findById(courseId);
        if(!course){
            return res.status(404).json({success:false, message: "Course not found"});
        }
        
        if(req.educator._id.toString() !== course.educatorId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to create a chapter in this course"});
        }
        const chapter = await Chapter.create({
            educatorId: req.educator._id,
            courseId: course._id,
            title
        });

        return res.status(201).json({success:true, message: "Chapter created successfully", chapter});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator and Student can get all chapters of a course
const courseAllChapters = async (req, res) => {
    try {
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }
        const course = await Course.findById(id).select("_id title");
        if (!course) {
            return res.status(404).json({success:false, message: "Course not found"});
        }
        const chapters = await Chapter.find({courseId: id}).sort({createdAt: 1});
        return res.status(200).json({success:true, chapters});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can update a chapter
const updateChapter = async (req, res) => {
    try {
        const chapterId = req.params.id;

        const { title } = req.body;
        if(title !== undefined && !title.trim()){
            return res.status(400).json({success:false, message: "Title is required"});
        }

        if(!mongoose.Types.ObjectId.isValid(chapterId)){
            return res.status(400).json({success:false, message: "Invalid chapter id"});
        }
        
        const chapter = await Chapter.findById(chapterId);
        if(!chapter){
            return res.status(404).json({success:false, message: "Chapter not found"});
        }

        if(req.educator._id.toString() !== chapter.educatorId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to update this chapter"});
        }

        const updatedChapter = await Chapter.findByIdAndUpdate(chapterId, {title}, {new:true});
        return res.status(200).json({success:true, message: "Chapter updated successfully", updatedChapter});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can delete a chapter
const deleteChapter = async (req, res) => {
    try {
        const chapterId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(chapterId)) {
            return res.status(400).json({success:false, message: "Invalid chapter id"});
        }
        
        const chapter = await Chapter.findById(chapterId);
        if(!chapter){
            return res.status(404).json({success:false, message: "Chapter not found"});
        }
        if(req.educator._id.toString() !== chapter.educatorId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to delete this chapter"});
        }

        await Lecture.deleteMany({ chapterId });

        await chapter.deleteOne();
        return res.status(200).json({success:true, message: "Chapter deleted successfully"});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

export {
    createChapter, courseAllChapters, updateChapter, deleteChapter
}