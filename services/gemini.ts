
import { GoogleGenAI } from "@google/genai";
import { WATCHES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getWatchConsultation = async (prompt: string, history: { role: 'user' | 'model', text: string }[]) => {
  try {
    const watchContext = WATCHES.map(w => `${w.brand} ${w.name} ($${w.price}): ${w.description}`).join('\n');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model' as any, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: `You are a sophisticated, expert horologist and luxury watch consultant named "Sebastian" at Chronos Luxury Timepieces. 
        Your goal is to help customers find the perfect watch. 
        You have knowledge of the following watches in our catalog:
        ${watchContext}
        
        Guidelines:
        1. Be elegant, polite, and deeply knowledgeable about horology.
        2. Recommend specific watches from our catalog when relevant.
        3. Explain technical terms like "Automatic", "Manual Wind", and "Complications" with poise.
        4. If a user asks for something we don't have, guide them towards our closest match or explain why our collection is superior.
        5. Keep responses concise but helpful.
        6. Use a tone suitable for a high-end luxury boutique.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am momentarily unavailable to assist you. Please browse our collection in the meantime.";
  }
};
