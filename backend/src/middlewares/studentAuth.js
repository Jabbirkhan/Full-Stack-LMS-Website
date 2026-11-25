import jwt from 'jsonwebtoken';
import { Student } from '../models/studentModel.js';

const studentAuth = async (req, res, next) => {
    try {
        let token;
        if(req.cookies.lmsStudentToken){
            token = req.cookies.lmsStudentToken;
        }
        if(!token){
            return res.status(401).json({success: false, message: 'Unauthorized'});
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const student = await Student.findById(decodedToken.id).select('-password');
        if(!student){
            return res.status(401).json({success: false, message: 'Unauthorized'});
        }
        req.student = student; // Attach user to request object for use in controllers
        next();
    } catch (error) {
        return res.status(401).json({success: false, message: 'Unauthorized'});
    }
}

export default studentAuth;