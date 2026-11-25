import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
        index: true
    },
    educatorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Educator',
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true
    },
}, { timestamps: true });

export const Chapter = mongoose.models.Chapter || mongoose.model('Chapter', chapterSchema);