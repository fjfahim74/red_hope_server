
import { NextFunction, Request, RequestHandler, Response } from "express";
import { ERROR_CODES } from "../constants/errorCodes";
import { AppError } from "../utils/AppError";

type UserRole = NonNullable<Request["user"]>["role"];

/**
 * Restricts route access to explicitly allowed user roles.
 */
export const authorizeRoles = (...allowedRoles: UserRole[]): RequestHandler => {
    return (
        req: Request,
        _res: Response,
        next: NextFunction
    ): void => {
        if (!req.user) {
            next(
                new AppError(
                    401,
                    "Authentication required",
                    ERROR_CODES.AUTH_UNAUTHORIZED
                )
            );
            return;
        }

        if (!allowedRoles.includes(req.user.role)) {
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
