import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AdminService } from "./admin.service";

const getOverview = catchAsync(async (_req: Request, res: Response) => {
    const result = await AdminService.getOverview();

    sendResponse(res, {
        statusCode: 200,
        message: "Admin overview retrieved successfully",
        data: result,
    });
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
    const status = String(req.query.status || "all");
    const result = await AdminService.getAllUsers(status);

    sendResponse(res, {
        statusCode: 200,
        message: "Users retrieved successfully",
        data: result,
    });
});

const updateUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AdminService.updateUser(
        String(req.params.id),
        req.body,
        res.locals.user!.id
    );

    sendResponse(res, {
        statusCode: 200,
        message: "User updated successfully",
        data: result,
    });
});

export const AdminController = {
    getOverview,
    getAllUsers,
    updateUser,
};