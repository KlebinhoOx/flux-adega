
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client. 
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTextResponse = async (prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Nenhuma resposta gerada.";
  } catch (error) {
    console.error("Gemini Text Error:", error);
    throw new Error("Falha ao gerar texto.");
  }
};

export const generateAdegaResponse = async (prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `Você é o Sommelier Virtual e Atendente da 'Flux Adega'. 
        Sua personalidade é sofisticada, amigável e extremamente conhecedora de vinhos, cervejas artesanais e destilados.`,
        temperature: 0.7,
      }
    });
    return response.text || "Desculpe, não consegui consultar o estoque agora.";
  } catch (error) {
    console.error("Adega AI Error:", error);
    throw new Error("Erro ao conectar com o sommelier.");
  }
};

export const generateImageResponse = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `High quality professional studio product photography of: ${prompt}. Isolated on dark background, premium lighting, 4k resolution.` }],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("Nenhum dado de imagem encontrado.");
  } catch (error) {
    console.error("Gemini Image Error:", error);
    throw new Error("Falha ao gerar imagem.");
  }
};
