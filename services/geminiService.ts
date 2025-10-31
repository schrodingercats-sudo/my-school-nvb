
import { GoogleGenAI } from "@google/genai";
import { SCHOOL_INFO_CONTEXT } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Chatbot will not function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getChatbotResponse = async (chatHistory: { role: string; parts: { text: string }[] }[], userMessage: string) => {
  if (!API_KEY) {
    return "I am sorry, but my connection to the server is not configured. Please contact the school for assistance.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [...chatHistory, { role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: SCHOOL_INFO_CONTEXT,
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "I'm having trouble connecting right now. Please try again later or contact the school directly.";
  }
};
