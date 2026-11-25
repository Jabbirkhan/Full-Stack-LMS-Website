import { Course } from "../models/courseModel.js";
import { Educator } from "../models/educatorModel.js";
import uploadOnCloundinary from "../utils/cloudinary.js";
import { v2 as cloudinary } from 'cloudinary';
import mongoose from 'mongoose';
import { Enrollment } from "../models/enrollmentModel.js";
import { Chapter } from "../models/chapterModel.js";
import { Lecture } from "../models/lectureModel.js";

// Educator can create new course
const createCourse = async (req, res) => {
    try {
        const id = req.educator._id;
        const { title, description, category, language, level, price, discount } = req.body;
        if(!title || !description || !category || !language || !level || price === undefined || discount === undefined){
            return res.status(400).json({success:false, message: "All fields are required"});
        }

        if (discount < 0 || discount > 100) {
            return res.status(400).json({success:false, message:"Discount must be between 0 and 100"});
        }
        
        if (price < 0) {
            return res.status(400).json({success:false, message:"Price must be greater than 0"});
        }

        const educator = await Educator.findById(id);
        if(!educator){
            return res.status(404).json({success:false, message: "Educator not found"});
        }

        const thumbnail = req.file ? req.file.path : null;
        if(!thumbnail){
            return res.status(400).json({success:false, message: "Thumbnail is required"});
        }

        const result = await uploadOnCloundinary(thumbnail);
        if(!result){
            return res.status(500).json({success:false, message:"Thumbnail upload failed"});
        }

        await Course.create({
            educatorId: educator._id,
            title,
            description,
            category,
            language,
            level,
            price,
            discount,
            thumbnail: result.secure_url,
            publicId: result.public_id
        });
        
        return res.status(201).json({success:true, message: "Course created successfully"});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can get his all courses 
const educatorAllCourses = async (req, res) => {
    try {
        const educatorId = req.educator._id;
        const courses = await Course.find({educatorId}, "-publicId").sort({createdAt: -1});
        return res.status(200).json({success:true, courses});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can update his course 
const updateCourse = async (req, res) => {
    try {
        const courseId = req.params.id;
        const { title, description, category, language, level, price, discount } = req.body;

        if (discount !== undefined && (discount < 0 || discount > 100)) {
            return res.status(400).json({success:false, message:"Discount must be between 0 and 100"});
        }
        
        if (price !== undefined && price < 0) {
            return res.status(400).json({success:false, message:"Price must be greater than 0"});
        }

        const thumbnail = req.file ? req.file.path : null;

        if(!mongoose.Types.ObjectId.isValid(courseId)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }

        const course = await Course.findById(courseId);
        if(!course){
            return res.status(404).json({success:false, message: "Course not found"});
        }

        if(req.educator._id.toString() !== course.educatorId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to update this course"});
        }

        let oldPublicId = null;
        if (thumbnail) {
            oldPublicId = course.publicId;
            const result = await uploadOnCloundinary(thumbnail);
            if (!result) {
                return res.status(500).json({success:false, message:"Thumbnail upload failed!"})
            }
            course.thumbnail = result.secure_url;
            course.publicId = result.public_id
        }

        if(title) course.title = title;
        if(description) course.description = description;
        if(category) course.category = category;
        if(language) course.language = language;
        if(level) course.level = level;
        if(price !== undefined) course.price = price;
        if(discount !== undefined) course.discount = discount;

        const updatedCourse = await course.save();
        if (oldPublicId) await cloudinary.uploader.destroy(oldPublicId);
        
        return res.status(200).json({success:true, message: "Course updated successfully", updatedCourse});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Educator can delete his course 
const deleteCourse = async (req, res) => {
    try {
        const courseId = req.params.id;

        if(!mongoose.Types.ObjectId.isValid(courseId)){
            return res.status(400).json({success:false, message: "Invalid course id"});
        }

        const course = await Course.findById(courseId);
        if(!course){
            return res.status(404).json({success:false, message: "Course not found"});
        }
        if(req.educator._id.toString() !== course.educatorId.toString()){
            return res.status(403).json({success:false, message: "You are not authorized to delete this course"});
        }
        if (course) {
            const result = await cloudinary.uploader.destroy(course.publicId);
            if (result.result !== "ok" && result.result !== "not found") {
                return res.status(500).json({ success: false, message: "Thumbnail delete failed!" });
            }
        }

        const lectures = await Lecture.find({ courseId });
        // here we are deleting videos from cloudinary
        if (lectures) {
            for (let i = 0; i < lectures.length; i++) {
                const result = await cloudinary.uploader.destroy(lectures[i].publicId);
                if (result.result !== "ok" && result.result !== "not found") {
                    return res.status(500).json({ success: false, message: "Lecture thumbnail delete failed!" });
                }
            }
        }
            
        await Enrollment.deleteMany({ courseId });
        await Chapter.deleteMany({ courseId });
        await Lecture.deleteMany({ courseId });

        await course.deleteOne();
        return res.status(200).json({success:true, message: "Course deleted successfully", course});
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

// Student can get all courses 
const allCourses = async (req, res) => {
    try {
        let page = Number(req.query.page) || 1;
        let limit = Number(req.query.limit) || 1;

        const search = req.query.search;
        const category = req.query.category;
        const level = req.query.level;
        const language = req.query.language;
        const sortBy = req.query.sortBy;

        if (page < 1) page = 1;
        if (limit < 1) limit = 1;

        const skip = (page - 1) * limit;

        const filter = {status: true};

        if (search) filter.title = { $regex: search, $options: "i" };
        if (category) filter.category = category;
        if (level) filter.level = level;
        if (language) filter.language = language;

        let sort = {createdAt: -1};
        if (sortBy === "Low-High") sort = { price: 1 };
        if (sortBy === "High-Low") sort = { price: -1 };
        
        const courses = await Course.find(filter, "-publicId")
        .populate("educatorId", "avatar name professionalTitle about skills")
        .sort(sort)
        .skip(skip)
            .limit(limit);
        
        const allCourses = await Course.find({ status: true }, "-publicId").populate("educatorId").sort({ createdAt: -1 }).limit(10);
        
        const totalCourses = await Course.countDocuments(filter);
        
        const categories = await Course.distinct("category");
        const levels = await Course.distinct("level");
        const languages = await Course.distinct("language");
        
        return res.status(200).json(
            {
                success: true,
                courses,
                categories,
                levels,
                languages,
                allCourses,
                totalCourses,
                currentPage: page,
                totalPages: Math.ceil(totalCourses / limit)
            });
    } catch (error) {
        return res.status(500).json({success:false, message: error.message});
    }
}

export {
    createCourse, educatorAllCourses, updateCourse, deleteCourse, allCourses
}