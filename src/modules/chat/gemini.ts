
import env from "../../config/env";

export const geminiModel = env.GEMINI_AI_MODEL;

export const getGeminiClient = async () => {
    if (!env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured.");
    }

    const { GoogleGenAI } = await import("@google/genai");

    return new GoogleGenAI({
        apiKey: env.GEMINI_API_KEY,
    });
};
