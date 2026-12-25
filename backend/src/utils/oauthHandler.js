import { Student } from "../models/studentModel.js";

const oAuthHandler = async ({ provider, providerId, name, email, avatar }) => {
    let student;

    // 1. Find existing OAuth user
    student = await Student.findOne({ providerId, provider });

    if (student) {
        student.name = name;
        student.avatar = avatar;
        await student.save();

        return student;
    }

    // 2. Find existing account by email
    if (email) {
        student = await Student.findOne({ email: email.toLowerCase() });

        if (student) {
            // Only link accounts when ownership is verified
            // and your account-linking policy permits it.
            student.provider = provider;
            student.providerId = providerId;
            student.avatar = avatar;

            await student.save();

            return student;
        }
    }

    // 3. Create new OAuth user
    student = await Student.create({
        name,
        email: email?.toLowerCase(),
        provider,
        providerId,
        avatar,
    });

    return student;
};

export default oAuthHandler;