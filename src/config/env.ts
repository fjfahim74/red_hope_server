import dotenv from "dotenv";

dotenv.config();

const BETTER_AUTH_URL =
    process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

const env = {
    PORT: Number(process.env.PORT) || 5000,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.MONGODB_URI as string,
    BETTER_AUTH_URL,
    BETTER_AUTH_JWKS_URL:
        process.env.BETTER_AUTH_JWKS_URL ??
        `${BETTER_AUTH_URL}/api/auth/jwks`,
    CLIENT_URL: process.env.CLIENT_URL || "http://localhost:3000",
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
    STRIPE_CURRENCY: process.env.STRIPE_CURRENCY || "usd",
};

export default env;