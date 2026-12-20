import { Types } from "mongoose";

export type DonationStatus =
    | "pending"
    | "inprogress"
    | "done"
    | "canceled";

export interface IDonationRequest {
    _id?: Types.ObjectId;

    requesterId: string;
    requesterName: string;
    requesterEmail: string;

    recipientName: string;
    recipientDistrict: string;
    recipientUpazila: string;

    hospitalName: string;
    fullAddress: string;

    bloodGroup: string;
    donationDate: string;
    donationTime: string;
    requestMessage: string;

    donationStatus: DonationStatus;

    donorName?: string;
    donorEmail?: string;

    createdAt?: Date;
    updatedAt?: Date;
}