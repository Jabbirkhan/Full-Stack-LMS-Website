import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    educatorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Educator',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    completedLectures: {
        type: Array,
        default: []
    },
    paymentId: {
        type: String,
        default: ''
    },
    paymentMethod: {
        type: String,
        required: true
    },
    paymentStatus: {
        type: String,
        default: 'Pending'
    },
    idempotencyKey: {
        type: String,
        required: function () {
            return this.paymentMethod === "stripe";
        }, // This field is required only for Stripe payments
    },
}, { timestamps: true });

enrollmentSchema.index(
  { userId: 1, idempotencyKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      idempotencyKey: { $type: "string" },
    },
  }
);

export const Enrollment = mongoose.models.Enrollment || mongoose.model('Enrollment', enrollmentSchema);