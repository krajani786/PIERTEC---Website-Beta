
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateContactResponse = async (name: string, email: string, message: string): Promise<string> => {
    const prompt = `
        A potential client named "${name}" with email "${email}" sent the following message:
        ---
        ${message}
        ---
        Your task is to write a creative, friendly, and slightly witty confirmation message for them.
        Acknowledge their request, address them by their name, and assure them that the team at Creative Nexus Studio will review their message and get back to them soon.
        Keep it concise and positive.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate response from Gemini API.");
    }
};
