
import { z } from "zod";

export const searchDonorsSchema = z.object({
    bloodGroup: z.enum([
        "A+", "A-", "B+", "B-",
        "AB+", "AB-", "O+", "O-",
    ]),
    district: z.string().trim().min(1, "District is required"),
    upazila: z.string().trim().optional(),
});

export type SearchDonorsInput = z.infer<typeof searchDonorsSchema>;
