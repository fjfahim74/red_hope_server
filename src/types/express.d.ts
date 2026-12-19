export interface ValidatedRequestData {
    params?: unknown;
    query?: unknown;
    body?: unknown;
}

declare global {
    namespace Express {
        interface Request {
            validated?: ValidatedRequestData;
        }
    }
}

export { };