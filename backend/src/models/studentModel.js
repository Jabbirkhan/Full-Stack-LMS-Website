import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        sparse: true, // Allow multiple null values
        unique: true,
        index: true,
        default: null,
    },
    password:{
        type: String,
        default: null
    },
    phone: {
        type: String,
        default: null  
    },
    avatar:{
        type: String,
        default: null
    },
    publicId: {
        type: String,
        default: null
    },
    provider:{
        type: String,
        default: null
    },
    providerId:{
        type: String,
        default: null
    },
    isAccountVerified: {
        type: Boolean,
        default: false
    },
    verifyOtp: {
        type: String,
        default: ''
    },
    verifyOtpExpiresAt: {
        type: Date,
        default: null
    },
    verifyResetOtp: {
        type: String,
        default: ''
    },
    resetOtpExpiresAt: {
        type: Date,
        default: null
    }
},{timestamps: true});

export const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);