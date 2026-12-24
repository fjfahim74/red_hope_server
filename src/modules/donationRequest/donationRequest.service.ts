import mongoose from "mongoose";
import { ERROR_CODES } from "../../constants/errorCodes";
import { AppError } from "../../utils/AppError";
import { DonationRequest } from "./donationRequest.model";
import {
    CreateDonationRequestInput,
    UpdateDonationRequestInput,
} from "./donationRequest.validation";
import { DonationStatus } from "./donationRequest.interface";

interface RequestUser {
    id: string;
    email: string;
    role: "donor" | "volunteer" | "admin";
    status: "active" | "blocked";
}

const getUserName = async (userId: string) => {
    const user = await mongoose.connection.collection("users").findOne({
        _id: new mongoose.Types.ObjectId(userId),
    });

    if (!user) {
        throw new AppError(404, "User not found", ERROR_CODES.NOT_FOUND);
    }

    return user.name as string;
};

const createDonationRequest = async (
    payload: CreateDonationRequestInput,
    user: RequestUser
) => {
    if (user.role !== "donor") {
        throw new AppError(403, "Only donors can create donation requests", ERROR_CODES.FORBIDDEN);
    }

    if (payload.donationDate < new Date().toISOString().split("T")[0]) {
        throw new AppError(400, "Donation date cannot be in the past", ERROR_CODES.VALIDATION_ERROR);
    }

    const requesterName = await getUserName(user.id);

    const request = await DonationRequest.create({
        ...payload,
        requesterId: user.id,
        requesterName,
        requesterEmail: user.email,
    });

    return request.toObject();
};

const getPublicDonationRequests = async () => {
    return DonationRequest.find({ donationStatus: "pending" })
        .sort({ createdAt: -1 })
        .lean();
};

const getAllDonationRequests = async () => {
    return DonationRequest.find({})
        .sort({ createdAt: -1 })
        .lean();
};

const getDonationRequestById = async (id: string) => {
    const request = await DonationRequest.findById(id).lean();

    if (!request) {
        throw new AppError(404, "Donation request not found", ERROR_CODES.NOT_FOUND);
    }

    return request;
};

const getMyDonationRequests = async (userId: string) => {
    return DonationRequest.find({ requesterId: userId })
        .sort({ createdAt: -1 })
        .lean();
};

const updateDonationRequest = async (
    id: string,
    payload: UpdateDonationRequestInput,
    user: RequestUser
) => {
    const request = await DonationRequest.findById(id);

    if (!request) {
        throw new AppError(404, "Donation request not found", ERROR_CODES.NOT_FOUND);
    }

    if (user.role !== "admin" && request.requesterId !== user.id) {
        throw new AppError(403, "You cannot update this request", ERROR_CODES.FORBIDDEN);
    }

    if (user.role !== "admin" && request.donationStatus !== "pending") {
        throw new AppError(
            400,
            "Only pending requests can be edited",
            ERROR_CODES.FORBIDDEN
        );
    }

    Object.assign(request, payload);
    await request.save();

    return request.toObject();
};

const deleteDonationRequest = async (id: string, user: RequestUser) => {
    const request = await DonationRequest.findById(id);

    if (!request) {
        throw new AppError(404, "Donation request not found", ERROR_CODES.NOT_FOUND);
    }

    if (user.role !== "admin" && request.requesterId !== user.id) {
        throw new AppError(403, "You cannot delete this request", ERROR_CODES.FORBIDDEN);
    }

    await request.deleteOne();

    return request.toObject();
};


const donateToRequest = async (id: string, user: RequestUser) => {
    if (
        user.role !== "donor" &&
        user.role !== "volunteer" &&
        user.role !== "admin"
    ) {
        throw new AppError(
            403,
            "You are not allowed to donate",
            ERROR_CODES.FORBIDDEN
        );
    }

    const donorName = await getUserName(user.id);

    // Only one donor can change a pending request to inprogress.
    const updatedRequest = await DonationRequest.findOneAndUpdate(
        {
            _id: id,
            donationStatus: "pending",
            requesterId: { $ne: user.id },
        },
        {
            $set: {
                donationStatus: "inprogress",
                donorName,
                donorEmail: user.email,
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (updatedRequest) {
        return updatedRequest.toObject();
    }

    const existingRequest = await DonationRequest.findById(id);

    if (!existingRequest) {
        throw new AppError(
            404,
            "Donation request not found",
            ERROR_CODES.NOT_FOUND
        );
    }

    if (existingRequest.requesterId === user.id) {
        throw new AppError(
            400,
            "You cannot donate to your own request",
            ERROR_CODES.FORBIDDEN
        );
    }

    throw new AppError(
        400,
        "This request is no longer available",
        ERROR_CODES.FORBIDDEN
    );
};



const updateDonationStatus = async (
    id: string,
    status: DonationStatus,
    user: RequestUser
) => {
    if (!["pending", "inprogress", "done", "canceled"].includes(status)) {
        throw new AppError(
            400,
            "Invalid donation status",
            ERROR_CODES.VALIDATION_ERROR
        );
    }

    const request = await DonationRequest.findById(id);

    if (!request) {
        throw new AppError(
            404,
            "Donation request not found",
            ERROR_CODES.NOT_FOUND
        );
    }

    const isOwner = request.requesterId === user.id;

    // Donors can only update their own requests
    if (user.role === "donor" && !isOwner) {
        throw new AppError(
            403,
            "You cannot update this request",
            ERROR_CODES.FORBIDDEN
        );
    }

    // Volunteers and donors can only mark in-progress requests
    // as done or canceled. Admins have full control.
    if (user.role !== "admin") {
        if (
            request.donationStatus !== "inprogress" ||
            !["done", "canceled"].includes(status)
        ) {
            throw new AppError(
                403,
                "Only in-progress requests can be marked done or canceled",
                ERROR_CODES.FORBIDDEN
            );
        }
    }

    request.donationStatus = status;
    await request.save();

    return request.toObject();
};


export const DonationRequestService = {
    createDonationRequest,
    getPublicDonationRequests,
    getDonationRequestById,
    getMyDonationRequests,
    updateDonationRequest,
    deleteDonationRequest,
    donateToRequest,
    updateDonationStatus,
    getAllDonationRequests,
};