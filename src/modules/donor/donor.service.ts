
import mongoose from "mongoose";
import { SearchDonorsInput } from "./donor.validation";

const searchDonors = async (filters: SearchDonorsInput) => {
    const query: Record<string, unknown> = {
        role: "donor",
        status: "active",
        bloodGroup: filters.bloodGroup,
        district: filters.district,
    };

    if (filters.upazila) {
        query.upazila = filters.upazila;
    }

    return mongoose.connection.collection("users")
        .find(query, {
            projection: {
                name: 1,
                image: 1,
                bloodGroup: 1,
                district: 1,
                upazila: 1,
            },
        })
        .sort({ name: 1 })
        .toArray();
};

export const DonorService = {
    searchDonors,
};
