
import { NextFunction, Request, RequestHandler, Response } from "express";
import { ERROR_CODES } from "../constants/errorCodes";
import { AppError, ErrorDetail } from "../utils/AppError";

export type ValidationResult<T = unknown> =
    | { success: true; data: T }
    | { success: false; details: ErrorDetail[] };

export type InputValidator<T = unknown> = (
    input: unknown
) => ValidationResult<T> | Promise<ValidationResult<T>>;

export interface RequestValidators {
    params?: InputValidator;
    query?: InputValidator;
    body?: InputValidator;
}

export const validateRequest = (
    validators: RequestValidators
): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const details: ErrorDetail[] = [];
            const validated: {
                params?: unknown;
                query?: unknown;
                body?: unknown;
            } = {};

            const parts: Array<keyof RequestValidators> = [
                "params",
                "query",
                "body",
            ];

            for (const part of parts) {
                const validator = validators[part];

                if (!validator) continue;

                const result = await validator(req[part]);

                if (!result.success) {
                    details.push(
                        ...result.details.map((issue) => ({
                            field: issue.field.startsWith(`${part}.`)
                                ? issue.field
                                : `${part}.${issue.field}`,
                            message: issue.message,
                        }))
                    );
                } else {
                    validated[part] = result.data;
                }
            }

            if (details.length > 0) {
                throw new AppError(
                    400,
                    "Validation failed",
                    ERROR_CODES.VALIDATION_ERROR,
                    details
                );
            }

            res.locals.validated = validated;
            next();
        } catch (error) {
            next(error);
        }
    };
};
