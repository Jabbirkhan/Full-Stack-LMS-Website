import jwt from "jsonwebtoken";
import { Educator } from "../models/educatorModel.js";

const educatorAuth = async (req, res, next) => {
    try {
        let token;
        if(req.cookies?.lmsEducatorToken){
            token = req.cookies.lmsEducatorToken;
        }
        if(!token){
            return res.status(401).json({success: false, message: 'Unauthorized'});
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const educator = await Educator.findById(decodedToken.id).select("-password");
        req.educator = educator
        next();
    } catch (error) {
        return res.status(401).json({success: false, message: 'Unauthorized'});
    }
}

export default educatorAuth;