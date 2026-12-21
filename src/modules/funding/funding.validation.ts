import { z } from "zod";

export const createCheckoutSchema = z.object({
    amount: z.number().min(50, "Minimum funding amount is $50").max(100000),
});

export const verifyCheckoutSchema = z.object({
    sessionId: z.string().min(1, "Stripe session ID is required"),
});

export type CreateCheckoutInput = z.infer<typeof createCheckoutSchema>;
export type VerifyCheckoutInput = z.infer<typeof verifyCheckoutSchema>;