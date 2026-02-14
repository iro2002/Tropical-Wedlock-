
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (prompt: string, imageBase64?: string): Promise<string> => {
  try {
    const contents: any[] = [{ text: prompt }];
    
    if (imageBase64) {
      contents.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64
        }
      });
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contents },
      config: {
        systemInstruction: "You are the AI assistant for Julian Vance, a professional photographer. Your tone is artistic, sophisticated, and helpful. You help clients understand photography styles, suggest photoshoot locations, or critique their uploaded images with a professional eye. Julian specializes in Portraits, Landscapes, and Editorial work. Keep responses concise but inspiring.",
      }
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The visual assistant is currently resting. Please try again later.";
  }
};
