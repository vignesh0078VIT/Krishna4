import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize client securely. 
// Note: In a production client-side app, you'd want to proxy this through a backend 
// to hide the key, but for this demo/requirement, we use process.env directly.
const ai = new GoogleGenAI({ apiKey });

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning placeholder.");
    return "Please configure the Gemini API Key to generate smart descriptions.";
  }

  try {
    const prompt = `Write a compelling, professional, and SEO-friendly e-commerce product description for a kitchen item named "${productName}" in the category "${category}". 
    The tone should be sophisticated yet accessible, suitable for a brand named "Krishna Industries". 
    Keep it under 60 words. Highlight durability and elegance.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Premium quality kitchen product designed for excellence and durability. Perfect for your modern home.";
  }
};
