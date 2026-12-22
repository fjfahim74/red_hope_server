
import mongoose from "mongoose";
import { NextFunction, Request, Response } from "express";
import env from "../config/env";
import { ERROR_CODES } from "../constants/errorCodes";
import { AppError } from "../utils/AppError";

type JoseModule = typeof import("jose", {
    with: { "resolution-mode": "import" }
});

type RemoteJwks = ReturnType<JoseModule["createRemoteJWKSet"]>;

let joseModulePromise: Promise<JoseModule> | null = null;
let jwks: RemoteJwks | null = null;

const getJose = async (): Promise<JoseModule> => {
    if (!joseModulePromise) {
        joseModulePromise = import("jose");
    }

    return joseModulePromise;
};

const getJwks = async (): Promise<RemoteJwks> => {
    if (!jwks) {
        const { createRemoteJWKSet } = await getJose();

        jwks = createRemoteJWKSet(
            new URL(env.BETTER_AUTH_JWKS_URL)
        );
    }

    return jwks;
};

export const authenticate = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            throw new AppError(
                401,
                "Authentication required",
                ERROR_CODES.AUTH_UNAUTHORIZED
            );
        }

        const token = authHeader.slice(7);
        const { jwtVerify } = await getJose();

        const { payload } = await jwtVerify(token, await getJwks(), {
            issuer: env.BETTER_AUTH_URL,
            audience: env.BETTER_AUTH_URL,
        });

        if (
            typeof payload.sub !== "string" ||
            typeof payload.email !== "string" ||
            !mongoose.Types.ObjectId.isValid(payload.sub)
        ) {
            throw new AppError(
                401,
                "Invalid authentication token",
                ERROR_CODES.AUTH_UNAUTHORIZED
            );
        }

        const user = await mongoose.connection
            .collection("users")
            .findOne({
                _id: new mongoose.Types.ObjectId(payload.sub),
            });

        if (!user) {
            throw new AppError(
                401,
                "User account not found",
                ERROR_CODES.AUTH_UNAUTHORIZED
            );
        }

        if (
            !["donor", "volunteer", "admin"].includes(user.role) ||
            !["active", "blocked"].includes(user.status)
        ) {
            throw new AppError(
                401,
                "Invalid user account",
                ERROR_CODES.AUTH_UNAUTHORIZED
            );
        }

        res.locals.user = {
            id: payload.sub,
            email: user.email,
            role: user.role,
            status: user.status,
        };

        next();
    } catch (error) {
        console.error("AUTHENTICATION ERROR:", error);
        if (error instanceof AppError) {
            next(error);
            return;
        }

        next(
            new AppError(
                401,
                "Invalid or expired authentication token",
                ERROR_CODES.AUTH_UNAUTHORIZED
            )
        );
    }
};
