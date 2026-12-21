
import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { AppError } from "../../utils/AppError";
import { ERROR_CODES } from "../../constants/errorCodes";
import {
    answerChatMessage,
    type ChatHistoryMessage,
} from "./chat.service";

const MAX_MESSAGE_LENGTH = 300;

const postGeneral = catchAsync(
    async (req: Request, res: Response): Promise<void> => {
        const message =
            typeof req.body?.message === "string"
                ? req.body.message.trim()
                : "";

        if (!message) {
            throw new AppError(
                400,
                "Please enter a message.",
                ERROR_CODES.VALIDATION_ERROR
            );
        }

        if (message.length > MAX_MESSAGE_LENGTH) {
            throw new AppError(
                400,
                "Message must be 300 characters or fewer.",
                ERROR_CODES.VALIDATION_ERROR
            );
        }


        const rawHistory: unknown[] = Array.isArray(req.body?.history)
            ? req.body.history
            : [];

        const history: ChatHistoryMessage[] = rawHistory
            .filter((item: unknown) => {
                if (typeof item !== "object" || item === null) {
                    return false;
                }

                const value = item as Record<string, unknown>;

                return (
                    (value.role === "user" || value.role === "assistant") &&
                    typeof value.content === "string"
                );
            })
            .slice(-8)
            .map((item: unknown) => {
                const value = item as Record<string, string>;

                return {
                    role: value.role as "user" | "assistant",
                    content: value.content.trim().slice(0, 300),
                };
            });


        const reply = await answerChatMessage(message, history);

        sendResponse(res, {
            statusCode: 200,
            message: "Chat response generated successfully.",
            data: { reply },
        });
    }
);

export const ChatController = {
    postGeneral,
};
