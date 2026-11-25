import { Student } from "../models/studentModel.js";

const oAuthHandler = async ({provider, providerId, name, email, avatar}) => {
    let student;

    student = await Student.findOne({ providerId, provider });
    if (!student && email) {
        student = await Student.findOne({ email });
        if (student) {
            student.provider = provider;
            student.providerId = providerId;
            await student.save();
        }
    }
    if (!student) {
        student = await Student.create({
            name,
            email,
            provider,
            providerId,
        });
    }
    return student;
}

export default oAuthHandler;