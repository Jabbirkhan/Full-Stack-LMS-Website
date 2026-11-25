import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema({
    chapterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Chapter',
        required: true,
        index: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    video: {
        type: String,
        required: true
    },
    publicId: {
        type: String,
        required: true
    },
    isPreview: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

export const Lecture = mongoose.models.Lecture || mongoose.model('Lecture', lectureSchema);