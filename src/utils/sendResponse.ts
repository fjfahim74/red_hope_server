import { Response } from "express";

interface ApiResponsePayload<T> {
    statusCode: number;
    message: string;
    data: T;
}

export const sendResponse = <T>(
    res: Response,
    payload: ApiResponsePayload<T>
): void => {
    const { statusCode, message, data } = payload;

    res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};