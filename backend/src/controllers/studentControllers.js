import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";
import oAuthHandler from "../utils/oauthHandler.js";
import { Student } from "../models/studentModel.js";
import transporter from "../config/nodeMailer.js";
import uploadOnCloundinary from "../utils/cloudinary.js";
import { v2 as cloudinary } from "cloudinary";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

const studentRegistration = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }
    const studentExist = await Student.findOne({ email });
    if (studentExist) {
      return res.status(400).json({ success: false, message: "Student already exist" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await Student.create({
      name,
      email,
      password: hashedPassword,
      provider: null,
      providerId: null,
      avatar: null,
    });

    return res.status(201).json({ success: true, message: "Student registered successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const studentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ success: false, message: "Student not found" });
    }

    if (!student.password) {
      return res.status(400).json({ success: false, message: "Please login using your OAuth provider" });
    }

    const ispasswordValid = await bcrypt.compare(password, student.password);
    if (!ispasswordValid) {
      return res.status(400).json({ success: false, message: "Password is invalid" });
    }

    const lmsStudentToken = createToken(student._id);
    if (!lmsStudentToken) {
      return res.status(400).json({ success: false, message: "Token generation failed" });
    }

    const options = {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production", // Set secure flag in production
      sameSite: "lax", // Prevent CSRF attacks
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    };

    return res
      .status(200)
      .cookie("lmsStudentToken", lmsStudentToken, options)
      .json({ success: true, message: "Login successful", role: 'student' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const handleGoogleCallback = async (req, res) => {
  const profile = req.user; // passpost.authenticate(it is a middleware) attaches profile to req.user
  try {
    if (!profile) {
      return res.redirect(`http://localhost:5173/student-login`);
    }
    const name = profile.displayName;
    const email = profile.emails[0].value;
    const providerId = profile.id;
    const avatar = profile.photos[0].value;

    const user = await oAuthHandler({
      provider: "google",
      providerId,
      name,
      email,
      avatar,
    });

    const lmsStudentToken = createToken(user._id);
    if (!lmsStudentToken) {
      return res
        .status(400)
        .json({ success: false, message: "Token generation failed" });
    }

    const options = {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production", // Set secure flag in production
      sameSite: "lax", // Allow sending cookies in cross-origin requests (for OAuth callback)
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    };

    res.cookie("lmsStudentToken", lmsStudentToken, options);

    return res.redirect(`http://localhost:5173/`);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const handleGithubCallback = async (req, res) => {
  const profile = req.user;
  try {
    if (!profile) {
      return res.redirect(`http://localhost:5173/student-login`);
    }

    const name = profile.username;
    const email = profile._json?.email || null;
    const providerId = profile.id;
    const avatar = profile.photos?.[0]?.value || profile._json?.avatar_url;

    const user = await oAuthHandler({
      provider: "github",
      providerId,
      name,
      email,
      avatar,
    });

    const lmsStudentToken = createToken(user._id);
    if (!lmsStudentToken) {
      return res
        .status(400)
        .json({ success: false, message: "Token generation failed" });
    }

    const options = {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production", // Set secure flag in production
      sameSite: "lax", // Set sameSite to 'lax' for GitHub to allow redirection back to the app after authentication
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    };

    res.cookie("lmsStudentToken", lmsStudentToken, options);

    return res.redirect(`http://localhost:5173/`);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const studentVerify = async (req, res) => {
  try {
    return res.status(200).json({ success: true, message: "Student verified successfully", role: 'student' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const studentLogout = async (req, res) => {
  try {
    res.clearCookie("lmsStudentToken", {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    return res.status(200).json({ success: true, message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const getProfile = async (req, res) => {
  try {
    const id = req.student._id;
    const student = await Student.findById(id).select("-password");
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }
    return res.status(200).json({ success: true, profile: student });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const updateProfile = async (req, res) => {
  try {
    const id = req.student._id;
    const { name, phone } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }

    const avatar = req.file ? req.file.path : null;

    let oldPublicId;
    if (avatar) {
      oldPublicId = student.public_id;
      const result = await uploadOnCloundinary(avatar);
      if (!result) {
        return res.status(500).json({ success: false, message: "Avatar upload failed!" });
      }
      student.public_id = result.public_id;
      student.avatar = result.secure_url;
    }

    if (name) student.name = name;
    if (phone) student.phone = phone;

    if (oldPublicId) {
      await cloudinary.uploader.destroy(oldPublicId);
    }
    
    await student.save();
    return res.status(200).json({ success: true, message: "Student profile updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const sendContactMessage = async (req, res) => {
  try {
    const {name, email, subject, message} = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: "Fields are empty!" });
    }

    const id = req.student._id;
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }

    if (student.isAccountVerified === false) {
      return res.status(400).json({ success: false, message: "Account is not verified" });
    }

    const emailOption = {
      from: student.email,
      to: process.env.ADMIN_EMAIL,
      subject: subject,
      text: `From ${name}, ${message}`,
    };

    await transporter.sendMail(emailOption);

    return res.status(200).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Send OTP to verify email
const sendVerifyEmailOtp = async (req, res) => {
  try {
    const id = req.student._id;
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }

    if (student.isAccountVerified) {
      return res.status(400).json({ success: false, message: "Account is already verified" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a random 6-digit OTP

    student.verifyOtp = otp;
    student.verifyOtpExpiresAt = Date.now() +  5 * 60 * 1000; // 5 minutes 
    await student.save();

    const emailOption = {
      from: process.env.SENDER_EMAIL,
      to: student.email,
      subject: "Verification email from LMS",
      text: `Your OTP for email verification is ${otp}`,
    };

    await transporter.sendMail(emailOption);

    return res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Verify OTP to verify email
const verifyEmailOtp = async (req, res) => {
  try {
    const id = req.student._id;
    const { otp } = req.body;
    if(!otp) {
      return res.status(400).json({ success: false, message: "OTP is required" });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }
    if (Date.now() > student.verifyOtpExpiresAt.getTime()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    if (student.verifyOtp === '' || student.verifyOtp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    student.isAccountVerified = true;
    student.verifyOtp = '';
    student.verifyOtpExpiresAt = null;

    await student.save();
    return res.status(200).json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Send OTP to reset password
const sendResetPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a random 6-digit OTP

    student.verifyResetOtp = otp;
    student.resetOtpExpiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    await student.save();

    const emailOption = {
      from: process.env.SENDER_EMAIL,
      to: student.email,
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
    const student = await Student.findOne({email});
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    if (!student.resetOtpExpiresAt || Date.now() > student.resetOtpExpiresAt.getTime()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    if(student.verifyResetOtp === '' || student.verifyResetOtp !== otp){
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    
    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// student can reset password
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!newPassword || !email || !otp) {
      return res.status(400).json({ success: false, message: "Email, Otp and password are required!" });
    }
    const student = await Student.findOne({email});
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    if (!student.resetOtpExpiresAt || Date.now() > student.resetOtpExpiresAt.getTime()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }
    if(student.verifyResetOtp === '' || student.verifyResetOtp !== otp){
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    student.password = hashedPassword;

    student.verifyResetOtp = "";
    student.resetOtpExpiresAt = null;

    await student.save();
    
    return res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

const deleteAccount = async (req, res) => {
  try {
    const id = req.student._id;
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found!" });
    }

    await Enrollment.findByIdAndDelete({ studentId: id });
    
    await cloudinary.uploader.destroy(student.public_id);

    res.clearCookie("lmsStudentToken", {
      httpOnly: true,
      secure: false,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });

    await student.deleteOne();
    return res.status(200).json({ success: true, message: "Account deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export {
  studentRegistration,
  studentLogin,
  handleGoogleCallback,
  handleGithubCallback,
  studentVerify,
  studentLogout,
  getProfile, updateProfile, deleteAccount,
  sendVerifyEmailOtp, verifyEmailOtp, sendResetPasswordOtp, verifyResetPasswordOtp, resetPassword,
  sendContactMessage,
};
