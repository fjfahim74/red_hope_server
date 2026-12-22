
import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { DonorService } from "./donor.service";
import { SearchDonorsInput } from "./donor.validation";

const searchDonors = catchAsync(async (req: Request, res: Response) => {
    const filters = res.locals.validated?.query as SearchDonorsInput;

    const result = await DonorService.searchDonors(filters);

    sendResponse(res, {
        statusCode: 200,
        message: "Donors retrieved successfully",
        data: result,
    });
});

export const DonorController = {
    searchDonors,
};
