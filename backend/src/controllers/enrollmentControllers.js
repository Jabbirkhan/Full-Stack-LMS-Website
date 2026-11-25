import mongoose from "mongoose";
import { Course } from "../models/courseModel.js";
import { Enrollment } from "../models/enrollmentModel.js";
import { Lecture } from "../models/lectureModel.js";
// 1. Import the Stripe library
import Stripe from "stripe";

// 2. stripe initialization
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173"; // Replace with your frontend URL

// global variables
const currency = 'USD'

const createStripeSession = async (enrollment) => {
    // Stripe Checkout's line_items must be an array
    // each line item must include a quantity
    const line_items = enrollment.map((item) => ({
        price_data: {
            currency: currency,
            product_data: {
                name: item.title
            },
            unit_amount: Math.round(item.price * 100), // Stripe requires amount in cents
        },
        quantity: 1,
    }));

    line_items.push({
        price_data: {
            currency: currency,
            product_data: {
                name: "Delivery Charges"
            },
            unit_amount: deliveryCharge * 100, // Stripe requires amount in cents
        },
        quantity: 1,
    })

    return stripe.checkout.sessions.create(
        {
            mode: "payment",
            line_items,
            success_url: `${frontendUrl}/verify?success=true&enrollmentId=${enrollment._id}`,
            cancel_url: `${frontendUrl}/verify?canceled=true&enrollmentId=${enrollment._id}`,
            // Metadata for the Checkout Session.
            metadata: {
                enrollmentId: enrollment._id.toString(),
                userId: req.user._id.toString(),
            },
            // Metadata for the PaymentIntent used by our webhook.
            payment_intent_data: {
                metadata: {
                    enrollmentId: enrollment._id.toString(),
                    userId: req.user._id.toString(),
                },
            },
        },
        {
            idempotencyKey: `checkout-session-${enrollment._id}`,
        }
    );
};

// Student can enroll in a course
const createEnrollment = async (req, res) => {
    try {
        const { paymentMethod, idempotencyKey } = req.body;

        const courseId = req.params.id;
        const id = req.student._id;

        if (!paymentMethod) {
            return res.status(400).json({ success: false, mesaage: "Payment method is missing!" });
        }

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ success: false, message: "Invalid course id" });
        }

        if (!idempotencyKey) {
            return res.status(400).json({ success: false, message: "A valid idempotency UUID is required" });
        }

        const existingEnrollment = await Enrollment.findOne({
            id,
            idempotencyKey,
        });

        if (existingEnrollment) {
            const session = await createStripeSession(existingEnrollment);
            return res.status(200).json({ success: true, session_url: session.url });
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        const enrolledAlreay = await Enrollment.findOne({ studentId: id, courseId });
        if (enrolledAlreay) {
            return res.status(400).json({ success: false, message: "You are already enrolled in this course" });
        }

        const enrollment = await Enrollment.create({
            studentId: id,
            courseId,
            educatorId: course.educatorId,
            amount: Math.floor(course.price - (course.price * course.discount) / 100),
            paymentMethod,
            idempotencyKey,
        });

        const session = await createStripeSession(enrollment);

        return res.status(200).json({ success: true, message: "Enrollment created successfully", enrollment, session_url: session.url });

    } catch (error) {
        if (error.code === 11000 && idempotencyKey) {
            const userId = req.user._id;
            const existingEnrollment = await Enrollment.findOne({
                userId,
                idempotencyKey,
            });

            if (existingEnrollment) {
                try {
                    const session = await createStripeSession(existingEnrollment);
                    return res.status(200).json({success: true, session_url: session.url});
                } catch (sessionError) {
                    console.error("Stripe session retry failed:", sessionError);
                }
            }
        }

        return res.status(500).json({ success: false, message: error.message });
    }
}

const handlePaymentIntent = async (paymentIntentId, payment) => {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    const { enrollmentId, userId } = paymentIntent.metadata;
    if (!enrollmentId || !userId) {
        return res.json({ success: false, message: "Payment metadata is missing" });
    }
    const enrollment = await Enrollment.findOne({
        _id: enrollmentId,
        userId,
    });
    if (!enrollment) {
        return res.json({ success: false, message: "Enrollment not found" });
    }
    // Never mark an order paid unless Stripe confirms it.
    if (payment && paymentIntent.status !== "succeeded") {
        return res.json({ success: false, message: "Payment is not successfull" });
    }
    if (payment && (paymentIntent.currency !== currency || paymentIntent.amount_received !== Math.round(enrollment.amount * 100))) {
        return res.json({ success: false, message: "Payment amount or currency mismatch" });
    }
    // Never downgrade a paid order.
    if (enrollment.payment) {
        return;
    }
    enrollment.payment = payment;
    await enrollment.save();
};

const stripeWebhook = async (req, res) => {
    const signature = req.headers["stripe-signature"]; // we get the signature when stripe send post request

    let event;
    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (error) {
        console.error("Invalid Stripe webhook:", error.message);
        return res.status(400).send("Invalid webhook signature");
    }
    try {
        switch (event.type) {
            case "payment_intent.succeeded":
                await handlePaymentIntent(event.data.object.id, true);
                break;
            case "payment_intent.payment_failed":
            case "payment_intent.canceled":
                await handlePaymentIntent(event.data.object.id, false);
                break;
            default:
                break;
        }
        return res.status(200).json({ received: true });
    } catch (error) {
        console.error("Stripe webhook processing error:", error);
        // Stripe can retry events after a server error.
        return res.status(500).json({ received: false });
    }
};

// 7. Verify the payment
const verifyStripePayment = async (req, res) => {
    try {
        const { enrollmentId } = req.query;
        const userId = req.user._id;

        const enrollment = await Enrollment.findOne({
            _id: enrollmentId,
            userId,
        });
        if (!enrollment) {
            return res.status(404).json({ success: false, message: "Enrollment not found" });
        }

        if (!enrollment.payment) {
            return res.status(200).json({success: false, payment: false, message:"Payment is pending confirmation. Please check again shortly."});
        }

        return res.status(200).json({success: true, payment: true, message: "Payment successful and order placed"});

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// Student can get all his enrolled courses
const enrolledCourses = async (req, res) => {
    try {
        const id = req.student._id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid student id" });
        }

        const enrollments = await Enrollment.find({ studentId: id }).populate("courseId", "-publicId").populate("educatorId", "name email professionalTitle about skills experience").populate("studentId", "-password -publicId");
        return res.status(200).json({ success: true, enrollments });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Educator and Student get all enrolled student on specific course
const studentEnrollmentsInCourse = async (req, res) => {
    try {
        const courseId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ success: false, message: "Invalid course id" });
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        const enrollments = await Enrollment.find({ courseId }).populate("studentId").populate("courseId");
        return res.status(200).json({ success: true, enrollments });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Educator can get all enrolled student on all course
const studentEnrollmentsInAllCourses = async (req, res) => {
    try {
        const id = req.educator._id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid educator id" });
        }

        const enrollments = await Enrollment.find({ educatorId: id }).populate("courseId").populate("studentId");
        return res.status(200).json({ success: true, enrollments });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Student can update enrolled course
const markLectureAsCompleted = async (req, res) => {
    try {
        const { courseId, lectureId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ success: false, message: "Invalid course id" });
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if (!mongoose.Types.ObjectId.isValid(lectureId)) {
            return res.status(400).json({ success: false, message: "Invalid lecture id" });
        }

        const lecture = await Lecture.findById(lectureId);
        if (!lecture) {
            return res.status(404).json({ success: false, message: "Lecture not found" });
        }

        if (lecture.courseId.toString() !== courseId) {
            return res.status(400).json({ success: false, message: "Lecture does not belong to this course." });
        }

        const enrollment = await Enrollment.findOne(
            {
                studentId: req.student._id,
                courseId
            }
        );
        if (!enrollment) {
            return res.status(404).json({ success: false, message: "You are not enrolled in this course" });
        }

        if (enrollment.completedLectures.includes(lectureId)) {
            return res.status(400).json({ success: false, message: "You have already completed this lecture" });
        }

        await Enrollment.findByIdAndUpdate(
            enrollment._id,
            {
                $addToSet: { // $addToSet prevents duplicates automatically.
                    completedLectures: lectureId
                }
            }
        );

        return res.status(200).json({ success: true, message: "Lecture completed successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}

export {
    createEnrollment,
    enrolledCourses,
    studentEnrollmentsInCourse,
    studentEnrollmentsInAllCourses,
    markLectureAsCompleted,
    verifyStripePayment,
    stripeWebhook
}

