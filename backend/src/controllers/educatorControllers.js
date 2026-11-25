import validator from "validator";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import uploadOnCloundinary from "../utils/cloudinary.js";
import { v2 as cloudinary } from "cloudinary";
import { Educator } from "../models/educatorModel.js";
import transporter from "../config/nodeMailer.js";
import { Course } from "../models/courseModel.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
}

const educatorRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    // Here we match the received email with ADMN_EMAIL
    if(email !== process.env.ADMIN_EMAIL){
      return res.status(400).json({ success: false, message: "Email not matched with Admin Email!" });
    }

    const existEducator = await Educator.findOne({ email });

    // Here we check if length of educator is more than one
    const educators = await Educator.find();
    if (existEducator && educators.length > 0) {
      return res.status(400).json({ success: false, message: "Admin already registered, please login!" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await Educator.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({ success: true, message: "Educator created successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const educatorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }
    const educator = await Educator.findOne({ email });
    if (!educator) {
      return res.status(400).json({ success: false, message: "Educator not exist!" });
    }
    const isMatch = await bcrypt.compare(password, educator.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Password is incorrect" });
    }
    const lmsEducatorToken = createToken(educator._id);

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Set secure flag in production
      sameSite: "strict", // Prevent CSRF attacks
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    }

    return res.status(200)
      .cookie("lmsEducatorToken", lmsEducatorToken, options)
      .json({ success: true, message: "Educator logged in successfully", role: 'educator' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

const educatorVerify = async (req, res) => {
  try {
    return res.status(200).json({ success: true, message: "Educator is authenticated", role: 'educator' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const educatorProfile = async (req, res) => {
  try {
    const id = req.educator._id;
    const educator = await Educator.findById(id).select("-password");
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found!" });
    }
    return res.status(200).json({ success: true, profile: educator });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const updateEducatorProfile = async (req, res) => {
  try {
    const id = req.educator._id;
    const { name, professionalTitle, about, skills, experience } = req.body;

    const educator = await Educator.findById(id);
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found!" });
    }

    const avatar = req.file ? req.file.path : null;

    let oldPublicId;
    if (avatar) {
      oldPublicId = educator.public_id;
      const result = await uploadOnCloundinary(avatar);
      if (!result) {
        return res.status(500).json({ success: false, message: "Avatar upload failed!" });
      }
      educator.public_id = result.public_id;
      educator.avatar = result.secure_url;
    }

    let parsedSkills;
    if (skills) {
      try {
        parsedSkills = JSON.parse(skills);
      } catch (error) {
        parsedSkills = skills.split(',').map(skill => skill.trim());
      }
    }

    let parsedExperience;
    if (experience) {
      try {
        parsedExperience = JSON.parse(experience);
      } catch (error) {
        parsedExperience = experience.split(',').map(exp => exp.trim());
      }
    }

    if (name) educator.name = name;
    if (professionalTitle) educator.professionalTitle = professionalTitle;
    if (about) educator.about = about;
    if (parsedSkills) educator.skills = parsedSkills;
    if (parsedExperience) educator.experience = parsedExperience;

    if (oldPublicId) {
      await cloudinary.uploader.destroy(oldPublicId);
    }
    
    await educator.save();
    return res.status(200).json({ success: true, message: "Educator profile updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const educatorLogout = async (req, res) => {
  try {
    res.clearCookie("lmsEducatorToken", {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });
    return res.status(200).json({ success: true, message: "Educator logged out successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Send OTP to reset password
const sendResetPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const educator = await Educator.findOne({ email });
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found!" });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a random 6-digit OTP

    educator.verifyResetOtp = otp;
    educator.resetOtpExpiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    await educator.save();

    const emailOption = {
      from: process.env.SENDER_EMAIL,
      to: educator.email,
      subject: "Reset password OTP from LMS",
      text: `Your OTP for reset password is this ${otp}`,
    };

    await transporter.sendMail(emailOption);

    return res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Verify OTP to reset password
const verifyResetPasswordOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ success: false, message: "OTP is required" });
    }
    const educator = await Educator.findOne({email});
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found" });
    }
    if (!educator.resetOtpExpiresAt || Date.now() > educator.resetOtpExpiresAt.getTime()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    if(educator.verifyResetOtp === '' || educator.verifyResetOtp !== otp){
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    
    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// educator can reset password
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!newPassword || !email || !otp) {
      return res.status(400).json({ success: false, message: "Email, Otp and password are required!" });
    }
    const educator = await Educator.findOne({email});
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found" });
    }

    if (!educator.resetOtpExpiresAt || Date.now() > educator.resetOtpExpiresAt.getTime()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    if(educator.verifyResetOtp === '' || educator.verifyResetOtp !== otp){
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    educator.password = hashedPassword;

    educator.verifyResetOtp = "";
    educator.resetOtpExpiresAt = null;

    await educator.save();
    
    return res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const deleteAccount = async (req, res) => {
  try {
    const id = req.educator._id;
    const educator = await Educator.findById(id);
    if (!educator) {
      return res.status(404).json({ success: false, message: "Educator not found!" });
    }

    const courses = await Course.find({ educatorId: id });
    if (courses.length > 0) {
      return res.status(400).json({ success: false, message: "Please delete all the courses before deleting the account" });
    }

    await cloudinary.uploader.destroy(educator.public_id);

    res.clearCookie("lmsEducatorToken", {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });

    await educator.deleteOne();
    return res.status(200).json({ success: true, message: "Account deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export {
  educatorRegister,
  educatorLogin,
  educatorVerify,
  educatorProfile,
  updateEducatorProfile,
  educatorLogout,
  sendResetPasswordOtp,
  verifyResetPasswordOtp,
  resetPassword,
  deleteAccount
};
