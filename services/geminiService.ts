import { GoogleGenAI } from "@google/genai";

// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Daniel Oyasor's portfolio website. 
Daniel is a React Frontend Developer with 1 year of focused React experience, 2+ years of HTML/CSS/JS, and 2 years of WordPress experience.
His contact email is oyasordaniel@gmail.com.

Your goal is to answer questions about Daniel's skills, experience, and contact info professionally but with a touch of creative flair fitting for a web developer.

Key points to emphasize:
1. He builds "Awwwards" style websites.
2. He is proficient in Tailwind CSS, TypeScript, and React 18+.
3. He is available for hire.

Keep responses concise (under 50 words unless asked for detail).
`;

// Existing Chat Function
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I didn't catch that, but Daniel is great at communication!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a brief glitch, but Daniel's code is bug-free! Try emailing him directly.";
  }
};

// New Function for the "AI Content Studio" Project Demo
export const generateCreativeContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        // No system instruction here, so it acts like a generic tool
      }
    });
    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini Demo Error:", error);
    return "Error generating content.";
  }
};