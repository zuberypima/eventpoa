
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  constructor() {}

  async generateInvitationBackground(theme: string, style: string, aspectRatio: string = "3:4"): Promise<string | null> {
    try {
      // Create a new instance right before making an API call to ensure it always uses the most up-to-date API key.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A professional, high-quality, elegant invitation card background for an event. Theme: ${theme}. Style: ${style}. The background should be artistic, minimalist, and leave clear, empty space in the center and bottom for text and a QR code. NO TEXT IN THE IMAGE. Highly detailed, aesthetic, premium feel.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio as any
          }
        }
      });

      // Find the image part, do not assume it is the first part.
      if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const mimeType = part.inlineData.mimeType;
            return `data:${mimeType};base64,${base64EncodeString}`;
          }
        }
      }
      return null;
    } catch (error) {
      console.error("Error generating background:", error);
      throw error;
    }
  }
}
