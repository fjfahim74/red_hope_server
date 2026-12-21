
import { Router, type RequestHandler } from "express";
import { ChatController } from "./chat.controller";

const router = Router();

const requests = new Map<
    string,
    { count: number; resetAt: number }
>();

const chatRateLimit: RequestHandler = (req, res, next) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    const windowMs = 60 * 1000;
    const maxRequests = 10;

    for (const [ip, record] of requests.entries()) {
        if (record.resetAt <= now) {
            requests.delete(ip);
        }
    }

    const current = requests.get(key);

    if (!current || current.resetAt <= now) {
        requests.set(key, {
            count: 1,
            resetAt: now + windowMs,
        });

        next();
        return;
    }

    if (current.count >= maxRequests) {
        res.status(429).json({
            success: false,
            message: "Too many messages. Please wait a minute and try again.",
            error: {
                code: "RATE_LIMITED",
            },
        });

        return;
    }

    current.count += 1;
    requests.set(key, current);

    next();
};

router.post("/general", chatRateLimit, ChatController.postGeneral);

export const ChatRoutes = router;
