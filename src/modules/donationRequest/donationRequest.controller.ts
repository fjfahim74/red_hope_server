import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { DonationRequestService } from "./donationRequest.service";
import {
    CreateDonationRequestInput,
    UpdateDonationRequestInput,
    DonationRequestIdParam,
    UpdateDonationStatusInput,
} from "./donationRequest.validation";
import { DonationStatus } from "./donationRequest.interface";

const createDonationRequest = catchAsync(async (req: Request, res: Response) => {
    const payload = res.locals.validated?.body as CreateDonationRequestInput;
    const result = await DonationRequestService.createDonationRequest(payload, res.locals.user!);

    sendResponse(res, {
        statusCode: 201,
        message: "Donation request created successfully",
        data: result,
    });
});

const getPublicDonationRequests = catchAsync(async (_req: Request, res: Response) => {
    const result = await DonationRequestService.getPublicDonationRequests();

    sendResponse(res, {
        statusCode: 200,
        message: "Donation requests retrieved successfully",
        data: result,
    });
});

const getDonationRequestById = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as DonationRequestIdParam;
    const result = await DonationRequestService.getDonationRequestById(id);

    sendResponse(res, {
        statusCode: 200,
        message: "Donation request retrieved successfully",
        data: result,
    });
});

const getMyDonationRequests = catchAsync(async (req: Request, res: Response) => {
    const result = await DonationRequestService.getMyDonationRequests(res.locals.user!.id);

    sendResponse(res, {
        statusCode: 200,
        message: "My donation requests retrieved successfully",
        data: result,
    });
});

const updateDonationRequest = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validatedvalidated?.params as DonationRequestIdParam;
    const payload = res.locals.validated?.body as UpdateDonationRequestInput;
    const result = await DonationRequestService.updateDonationRequest(id, payload, res.locals.user!);

    sendResponse(res, {
        statusCode: 200,
        message: "Donation request updated successfully",
        data: result,
    });
});

const deleteDonationRequest = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as DonationRequestIdParam;
    const result = await DonationRequestService.deleteDonationRequest(id, res.locals.user!);

    sendResponse(res, {
        statusCode: 200,
        message: "Donation request deleted successfully",
        data: result,
    });
});

const donateToRequest = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as DonationRequestIdParam;
    const result = await DonationRequestService.donateToRequest(id, res.locals.user!);

    sendResponse(res, {
        statusCode: 200,
        message: "Thank you for responding to this donation request",
        data: result,
    });
});

const updateDonationStatus = catchAsync(async (req: Request, res: Response) => {
    const { id } = res.locals.validated?.params as DonationRequestIdParam;
    const { status } = res.locals.validated?.body as UpdateDonationStatusInput;

    const result = await DonationRequestService.updateDonationStatus(
        id,
        status,
        res.locals.user!
    );

    sendResponse(res, {
        statusCode: 200,
        message: "Donation status updated successfully",
        data: result,
    });
});

const getAllDonationRequests = catchAsync(
    async (_req: Request, res: Response) => {
        const result = await DonationRequestService.getAllDonationRequests();

        sendResponse(res, {
            statusCode: 200,
            message: "All donation requests retrieved successfully",
            data: result,
        });
    }
);

export const DonationRequestController = {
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