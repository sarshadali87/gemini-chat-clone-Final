
import { GoogleGenAI, Chat } from "@google/genai";

const systemInstruction = {
    parts: [{ text: "You are a highly responsive, helpful, and friendly AI assistant designed to emulate the best features of modern LLM interfaces. Format your answers clearly using Markdown, including code blocks where appropriate." }]
};

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable is not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

export const startChat = (): Chat => {
    const aiInstance = getAI();
    return aiInstance.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction,
        },
    });
};
