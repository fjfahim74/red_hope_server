import mongoose from "mongoose";
import getStripe from "../../config/stripe";
import env from "../../config/env";
import { AppError } from "../../utils/AppError";
import { ERROR_CODES } from "../../constants/errorCodes";
import { Funding } from "./funding.model";

const usersCollection = () => mongoose.connection.collection("users");

const getFunds = async () => {
    return Funding.find({ paymentStatus: "paid" })
        .select("donorName donorImage amount currency createdAt")
        .sort({ createdAt: -1 })
        .lean();
};

const createCheckoutSession = async (
    donorId: string,
    donorEmail: string,
    amount: number
) => {
    const user = await usersCollection().findOne({
        _id: new mongoose.Types.ObjectId(donorId),
    });

    if (!user) {
        throw new AppError(404, "User not found", ERROR_CODES.NOT_FOUND);
    }

    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: donorEmail,
        line_items: [
            {
                price_data: {
                    currency: env.STRIPE_CURRENCY,
                    product_data: {
                        name: "RedHope Organization Funding",
                        description: "Support the RedHope blood donation community.",
                    },
                    unit_amount: Math.round(amount * 100),
                },
                quantity: 1,
            },
        ],
        metadata: {
            donorId,
        },
        success_url: `${env.CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${env.CLIENT_URL}/payment/cancel`,
    });

    if (!session.url) {
        throw new AppError(
            500,
            "Unable to create Stripe checkout URL",
            ERROR_CODES.INTERNAL_ERROR
        );
    }

    return {
        redirectUrl: session.url,
    };
};

const verifyCheckoutSession = async (
    sessionId: string,
    currentUserId: string
) => {
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.metadata?.donorId !== currentUserId) {
        throw new AppError(
            403,
            "You are not allowed to verify this payment",
            ERROR_CODES.FORBIDDEN
        );
    }

    if (session.status !== "complete" || session.payment_status !== "paid") {
        throw new AppError(
            400,
            "Payment has not been completed",
            ERROR_CODES.VALIDATION_ERROR
        );
    }

    if (!session.amount_total || !session.currency) {
        throw new AppError(
            400,
            "Invalid payment information",
            ERROR_CODES.VALIDATION_ERROR
        );
    }

    const user = await usersCollection().findOne({
        _id: new mongoose.Types.ObjectId(currentUserId),
    });

    if (!user) {
        throw new AppError(404, "User not found", ERROR_CODES.NOT_FOUND);
    }

    // Save only once, even if the success page is refreshed.
    const funding = await Funding.findOneAndUpdate(
        { stripeSessionId: session.id },
        {
            $setOnInsert: {
                donorId: currentUserId,
                donorName: user.name || "RedHope Member",
                donorEmail: user.email,
                donorImage: user.image || "",
                amount: session.amount_total / 100,
                currency: session.currency,
                stripeSessionId: session.id,
                paymentStatus: "paid",
            },
        },
        {
            new: true,
            upsert: true,
        }
    ).lean();

    return funding;
};

export const FundingService = {
    getFunds,
    createCheckoutSession,
    verifyCheckoutSession,
};