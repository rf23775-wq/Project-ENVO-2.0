import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || "";

if (!API_KEY) {
  console.warn("GEMINI_API_KEY is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export type Message = {
  role: "user" | "model";
  content: string;
  image?: string;
};

export const generateCaption = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: userPrompt }],
        },
      ],
      config: {
        systemInstruction: "You are a world-class social media copywriter for B.O.S (Blueprint of Success). Your target audience is Filipino OFWs. Generate high-converting, emotional, and persuasive Facebook captions in Tagalog or Taglish. Focus on success, hard work, and achieving dreams. Include relevant emojis and a strong call to action.",
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text || "Walang response generated, try ulit.";
  } catch (error) {
    console.error("Error generating caption:", error);
    throw error;
  }
};

export const generateImage = async (userPrompt: string): Promise<{ text?: string; imageUrl?: string }> => {
  try {
    // Enhance prompt for marketing style
    const enhancedPrompt = `A high-quality, professional marketing image for B.O.S (Blueprint of Success). Style: cinematic, realistic, premium, ad-style. Theme: success, luxury, or achievement. Context: ${userPrompt}. Focus on clean composition and visual impact.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: [
        {
          role: "user",
          parts: [{ text: enhancedPrompt }],
        },
      ],
      config: {
        responseModalities: ["TEXT", "IMAGE"],
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let imageUrl: string | undefined;
    let text: string | undefined;

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
        } else if (part.text) {
          text = part.text;
        }
      }
    }

    if (!imageUrl) {
      return { text: "Walang image generated, try ulit." };
    }

    return { text, imageUrl };
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};
