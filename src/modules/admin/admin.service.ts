import mongoose from "mongoose";
import { AppError } from "../../utils/AppError";
import { ERROR_CODES } from "../../constants/errorCodes";
import { DonationRequest } from "../donationRequest/donationRequest.model";
import { Funding } from "../funding/funding.model";

const usersCollection = () => mongoose.connection.collection("users");

const getOverview = async () => {
    const totalUsers = await usersCollection().countDocuments({
        role: "donor",
    });
    const totalDonationRequests = await DonationRequest.countDocuments();
    const fundingResult = await Funding.aggregate([
        { $match: { paymentStatus: "paid" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalFunding = fundingResult[0]?.total ?? 0;

    const requestsByStatus = await DonationRequest.aggregate([
        { $group: { _id: "$donationStatus", count: { $sum: 1 } } },
    ]);

    const requestsByBloodGroup = await DonationRequest.aggregate([
        { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
    ]);

    return {
        totalUsers,
        totalDonationRequests,
        totalFunding,
        requestsByStatus: requestsByStatus.map((item) => ({
            status: item._id,
            count: item.count,
        })),
        requestsByBloodGroup: requestsByBloodGroup.map((item) => ({
            bloodGroup: item._id,
            count: item.count,
        })),
    };
};

const getAllUsers = async (status: string) => {
    const filter: Record<string, unknown> = {};

    if (status === "active" || status === "blocked") {
        filter.status = status;
    }

    return usersCollection()
        .find(filter, {
            projection: {
                name: 1,
                email: 1,
                image: 1,
                role: 1,
                status: 1,
                createdAt: 1,
            },
        })
        .sort({ createdAt: -1 })
        .toArray();
};

const updateUser = async (
    id: string,
    payload: { role?: string; status?: string },
    currentUserId: string
) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError(400, "Invalid user ID", ERROR_CODES.VALIDATION_ERROR);
    }

    if (id === currentUserId) {
        throw new AppError(
            400,
            "You cannot change your own account",
            ERROR_CODES.FORBIDDEN
        );
    }

    if (
        payload.role &&
        !["donor", "volunteer", "admin"].includes(payload.role)
    ) {
        throw new AppError(400, "Invalid role", ERROR_CODES.VALIDATION_ERROR);
    }

    if (
        payload.status &&
        !["active", "blocked"].includes(payload.status)
    ) {
        throw new AppError(400, "Invalid status", ERROR_CODES.VALIDATION_ERROR);
    }

    if (payload.role === undefined && payload.status === undefined) {
        throw new AppError(400, "Nothing to update", ERROR_CODES.VALIDATION_ERROR);
    }
    const updateFields: Record<string, string> = {};

    if (payload.role !== undefined) {
        updateFields.role = payload.role;
    }

    if (payload.status !== undefined) {
        updateFields.status = payload.status;
    }

    const result = await usersCollection().updateOne(
        { _id: new mongoose.Types.ObjectId(id) },
        {
            $set: {
                ...updateFields,
                updatedAt: new Date(),
            },
        }
    );

    if (!result.matchedCount) {
        throw new AppError(404, "User not found", ERROR_CODES.NOT_FOUND);
    }

    return usersCollection().findOne(
        { _id: new mongoose.Types.ObjectId(id) },
        {
            projection: {
                name: 1,
                email: 1,
                image: 1,
                role: 1,
                status: 1,
                createdAt: 1,
            },
        }
    );
};

export const AdminService = {
    getOverview,
    getAllUsers,
    updateUser,
};