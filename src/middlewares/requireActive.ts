
import { NextFunction, RequestHandler, Response } from "express";
import { ERROR_CODES } from "../constants/errorCodes";
import { AppError } from "../utils/AppError";

export const requireActive: RequestHandler = (
    _req,
    res: Response,
    next: NextFunction
): void => {
    const user = res.locals.user;

    if (!user) {
        next(
            new AppError(
                401,
                "Authentication required",
                ERROR_CODES.AUTH_UNAUTHORIZED
            )
        );
        return;
    }

    if (user.status !== "active") {
        next(
            new AppError(
                403,
                "Your account is blocked. This action is not allowed.",
                ERROR_CODES.FORBIDDEN
            )
        );
        return;
    }

    next();
};
