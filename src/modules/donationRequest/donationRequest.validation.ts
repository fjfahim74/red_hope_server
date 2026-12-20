import { z } from "zod";

const bloodGroups = [
    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
    "O+",
    "O-",
];

const donationRequestIdSchema = z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid donation request ID");

export const createDonationRequestSchema = z
    .object({
        recipientName: z.string().trim().min(2),
        recipientDistrict: z.string().min(1),
        recipientUpazila: z.string().min(1),
        hospitalName: z.string().trim().min(2),
        fullAddress: z.string().trim().min(5),
        bloodGroup: z.enum(bloodGroups as [string, ...string[]]),
        donationDate: z.string().min(1),
        donationTime: z.string().min(1),
        requestMessage: z.string().trim().min(10).max(500),
    })
    .strict();

export const updateDonationRequestSchema =
    createDonationRequestSchema.partial();

export const donationRequestIdParamSchema = z
    .object({
        id: donationRequestIdSchema,
    })
    .strict();

export const updateDonationStatusSchema = z
    .object({
        status: z.enum(["pending", "inprogress", "done", "canceled"]),
    })
    .strict();

export type CreateDonationRequestInput = z.infer<
    typeof createDonationRequestSchema
>;

export type UpdateDonationRequestInput = z.infer<
    typeof updateDonationRequestSchema
>;

export type DonationRequestIdParam = z.infer<
    typeof donationRequestIdParamSchema
>;

export type UpdateDonationStatusInput = z.infer<
    typeof updateDonationStatusSchema
>;