
export interface AuthenticatedUser {
    id: string;
    email: string;
    role: "donor" | "volunteer" | "admin";
    status: "active" | "blocked";
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedUser;
            validated?: {
                params?: unknown;
                query?: unknown;
                body?: unknown;
            };
        }
    }
}

export { };
