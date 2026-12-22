
import { NextFunction, Request, RequestHandler, Response } from "express";
import { ERROR_CODES } from "../constants/errorCodes";
import { AppError } from "../utils/AppError";

type UserRole = NonNullable<Response["locals"]["user"]>["role"];

export const authorizeRoles = (...allowedRoles: UserRole[]): RequestHandler => {
    return (
        _req: Request,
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

        if (!allowedRoles.includes(user.role)) {
            next(
                new AppError(
                    403,
                    "You do not have permission to access this resource",
                    ERROR_CODES.FORBIDDEN
                )
            );
            return;
        }

        next();
    };
};
