import { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import env from "../config/env";
import { ERROR_CODES, ErrorCode } from "../constants/errorCodes";
import { AppError, ErrorDetail } from "../utils/AppError";

export const globalErrorHandler: ErrorRequestHandler = (
    err: unknown,
    _req,
    res,
    _next
) => {
    let statusCode = 500;
    let message = "Internal server error";
    let code: ErrorCode = ERROR_CODES.INTERNAL_ERROR;
    let details: ErrorDetail[] | undefined;

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
        code = err.code;
        details = err.details;
    } else if (err instanceof mongoose.Error.ValidationError) {
        statusCode = 400;
        message = "Validation failed";
        code = ERROR_CODES.VALIDATION_ERROR;

        details = Object.values(err.errors).map((error) => ({
            field: error.path,
            message: error.message,
        }));
    } else if (err instanceof mongoose.Error.CastError) {
        statusCode = 400;
        message = "Invalid identifier format";
        code = ERROR_CODES.VALIDATION_ERROR;
    } else if (err instanceof Error && env.NODE_ENV !== "production") {
        message = err.message;
    }

    if (statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        error: {
            code,
            ...(details && details.length > 0 ? { details } : {}),
        },
    });
};

export default globalErrorHandler;