import { config as loadEnv } from "dotenv";
import { resolve } from "path";
import { GoogleGenAI } from "@google/genai";

loadEnv({ path: resolve(__dirname, "../.env.local") });
loadEnv({ path: resolve(__dirname, "../../.env.local") });

let aiClient: GoogleGenAI | null = null;

/**
 * Server-side Gemini client — calls the Gemini API directly with an API key.
 * Does not go through Firebase AI Logic, so App Check is not involved.
 */
export function getGeminiClient(): GoogleGenAI {
  if (aiClient) return aiClient;

  const apiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? "";
  if (!apiKey) {
    throw new Error(
      "Missing GEMINI_API_KEY. Create one at https://aistudio.google.com/apikey and add it to functions/.env.local"
    );
  }

  aiClient = new GoogleGenAI({ apiKey });
  return aiClient;
}

export const PRESS_SEARCH_MODEL = "gemini-2.5-flash";
