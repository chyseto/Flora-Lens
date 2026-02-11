
import { GoogleGenAI, Type } from "@google/genai";
import { AnimalInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeAnimalImage = async (base64Image: string): Promise<AnimalInfo> => {
  const model = "gemini-3-flash-preview";

  const prompt = "Identify the animal in this image. If it is not an animal, set isAnimal to false. If it is an animal, provide the common name, scientific name, general type (e.g., Mammal, Bird, Reptile, Insect), its natural habitat description, a list of 3 interesting facts, and its current conservation status.";

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(',')[1] || base64Image,
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            type: { type: Type.STRING },
            habitat: { type: Type.STRING },
            facts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            conservationStatus: { type: Type.STRING },
            isAnimal: { type: Type.BOOLEAN }
          },
          required: ["name", "scientificName", "type", "habitat", "facts", "conservationStatus", "isAnimal"]
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("Gagal mendapatkan respons dari AI");
    
    return JSON.parse(text) as AnimalInfo;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Gagal menganalisis gambar. Pastikan gambar hewan terlihat jelas.");
  }
};
