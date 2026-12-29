import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenRouter } from "@langchain/openrouter";

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
});

const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY
});

const openrouter = new ChatOpenRouter({
    model: "openrouter/free",
    temperature: 0,
    maxTokens: 4000,
    apiKey: process.env.OPENROUTER_API_KEY
});

export const getModel = async (agent) => {
    switch (agent) {
        case "chat":
        case "search":
        case "intent":
        case "diagram":
        case "resume":
        case "data":
        case "video":
        case "ppt":
        case "pdf":
            return groq;

        case "coding":
        case "translate":
            return openrouter;

        case "imageAnalyzer":
            return gemini;

        default:
            return groq;
    }
};