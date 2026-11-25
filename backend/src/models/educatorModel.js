import mongoose from "mongoose";

const educatorSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        unique: true,
        index: true
    },
    password:{
        type: String,
        default: null
    },
    professionalTitle: {
        type: String,
        default: ''
    },
    about: {
        type: String,
        default: ''
    },
    skills: {
        type: Array,
        default: []
    },
    experience: {
        type: Array,
        default: []
    },
    avatar:{
        type: String,
        default: null
    },
    publicId: {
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

export const Educator = mongoose.models.Educator || mongoose.model('Educator', educatorSchema);