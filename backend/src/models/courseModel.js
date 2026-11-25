import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    educatorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Educator',
        required: true,
        index: true
    },
    title:{
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    thumbnail:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true
    },
    language:{
        type: String,
        required: true
    },
    level:{
        type: String,
        required: true,
        enum: ["Beginner", "Intermediate", "Advance"]
    },
    price:{
        type: Number,
        required: true
    },
    discount:{
        type: Number,
        required: true
    },
    publicId:{
        type: String,
        required: true
    },
    rating:{
        type: Array,
        default: []
    },
    status:{
        type: Boolean,
        default: true
    },
},{timestamps: true});

export const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);