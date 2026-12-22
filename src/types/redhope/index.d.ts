
export interface AuthenticatedUser {
    id: string;
    email: string;
    role: "donor" | "volunteer" | "admin";
    status: "active" | "blocked";
}

declare module "express-serve-static-core" {
    interface Request {
        user?: import("./index").AuthenticatedUser;
        validated?: {
            params?: unknown;
            query?: unknown;
            body?: unknown;
        };
    }
}

export { };
