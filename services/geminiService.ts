import { GoogleGenAI } from "@google/genai";

/**
 * Generates a poster using Gemini 2.5 Flash Image (Nano Banana)
 */
export const generatePoster = async (
  productName: string,
  description: string,
  stylePrompt: string
): Promise<string> => {
  // Always create a new instance to ensure the latest key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const fullPrompt = `Professional advertising poster for a product named "${productName}". 
  Product Description: ${description}. 
  Visual Style: ${stylePrompt}. 
  High quality, commercial photography, award-winning composition, detailed textures.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: fullPrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4", // Poster ratio
        },
      },
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data received from Gemini.");
  } catch (error) {
    console.error("Error generating poster:", error);
    throw error;
  }
};

/**
 * Edits an uploaded image using Gemini 2.5 Flash Image (Nano Banana)
 */
export const editPoster = async (
  base64Image: string,
  mimeType: string,
  instructions: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: `Edit this image: ${instructions}. Maintain the original aspect ratio and high quality.`,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No edited image data received from Gemini.");
  } catch (error) {
    console.error("Error editing poster:", error);
    throw error;
  }
};

// Utility to convert File to Base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};
