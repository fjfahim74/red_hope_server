
export interface AuthenticatedUser {
    id: string;
    email: string;
    role: "donor" | "volunteer" | "admin";
    status: "active" | "blocked";
}

export interface ValidatedData {
    params?: unknown;
    query?: unknown;
    body?: unknown;
}

declare global {
    namespace Express {
        interface Locals {
            user?: AuthenticatedUser;
            validated?: ValidatedData;
        }
    }
}

export { };
