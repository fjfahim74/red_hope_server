import mongoose, { Schema } from "mongoose";

const fundingSchema = new Schema(
    {
        donorId: {
            type: String,
            required: true,
        },
        donorName: {
            type: String,
            required: true,
        },
        donorEmail: {
            type: String,
            required: true,
        },
        donorImage: {
            type: String,
            default: "",
        },
        amount: {
            type: Number,
            required: true,
            min: 1,
        },
        currency: {
            type: String,
            required: true,
            lowercase: true,
        },
        stripeSessionId: {
            type: String,
            required: true,
            unique: true,
        },
        paymentStatus: {
            type: String,
            enum: ["paid"],
            default: "paid",
        },
    },
    {
        timestamps: true,
    }
);

export const Funding = mongoose.model("Funding", fundingSchema);