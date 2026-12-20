import mongoose, { Schema } from "mongoose";
import { IDonationRequest } from "./donationRequest.interface";

const donationRequestSchema = new Schema<IDonationRequest>(
    {
        requesterId: {
            type: String,
            required: true,
        },
        requesterName: {
            type: String,
            required: true,
        },
        requesterEmail: {
            type: String,
            required: true,
        },
        recipientName: {
            type: String,
            required: true,
            trim: true,
        },
        recipientDistrict: {
            type: String,
            required: true,
        },
        recipientUpazila: {
            type: String,
            required: true,
        },
        hospitalName: {
            type: String,
            required: true,
            trim: true,
        },
        fullAddress: {
            type: String,
            required: true,
            trim: true,
        },
        bloodGroup: {
            type: String,
            required: true,
        },
        donationDate: {
            type: String,
            required: true,
        },
        donationTime: {
            type: String,
            required: true,
        },
        requestMessage: {
            type: String,
            required: true,
            maxlength: 500,
        },
        donationStatus: {
            type: String,
            enum: ["pending", "inprogress", "done", "canceled"],
            default: "pending",
        },
        donorName: String,
        donorEmail: String,
    },
    {
        timestamps: true,
    }
);

export const DonationRequest = mongoose.model<IDonationRequest>(
    "DonationRequest",
    donationRequestSchema
);