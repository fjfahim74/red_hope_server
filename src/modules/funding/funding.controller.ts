import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { FundingService } from "./funding.service";
import {
    CreateCheckoutInput,
    VerifyCheckoutInput,
} from "./funding.validation";

const getFunds = catchAsync(async (_req: Request, res: Response) => {
    const result = await FundingService.getFunds();

    sendResponse(res, {
        statusCode: 200,
        message: "Funding records retrieved successfully",
        data: result,
    });
});

const createCheckoutSession = catchAsync(
    async (req: Request, res: Response) => {
        const { amount } = res.locals.validated?.body as CreateCheckoutInput;

        const result = await FundingService.createCheckoutSession(
            res.locals.user!.id,
            res.locals.user!.email,
            amount
        );

        sendResponse(res, {
            statusCode: 200,
            message: "Checkout session created successfully",
            data: result,
        });
    }
);

const verifyCheckoutSession = catchAsync(
    async (req: Request, res: Response) => {
        const { sessionId } = res.locals.validated?.body as VerifyCheckoutInput;

        const result = await FundingService.verifyCheckoutSession(
            sessionId,
            res.locals.user!.id
        );

        sendResponse(res, {
            statusCode: 200,
            message: "Payment verified successfully",
            data: result,
        });
    }
);

export const FundingController = {
    getFunds,
    createCheckoutSession,
    verifyCheckoutSession,
};