
import { GoogleGenAI, Type } from "@google/genai";
import { InventoryItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBusinessProfiling = async (industry: string, size: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a sample inventory setup for a ${size} ${industry} business. 
    Return a list of 10 items with SKU, Name, Category, Quantity, and MinThreshold.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            sku: { type: Type.STRING },
            name: { type: Type.STRING },
            category: { type: Type.STRING },
            quantity: { type: Type.NUMBER },
            minThreshold: { type: Type.NUMBER },
            price: { type: Type.NUMBER },
            location: { type: Type.STRING }
          },
          required: ["sku", "name", "category", "quantity", "minThreshold", "price", "location"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
};

export const parseVoiceCommand = async (command: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Translate the following warehouse voice command into a structured action: "${command}".
    Possible actions: FIND_SKU, SHOW_SHIPMENTS, START_RECEIVING, MOVE_STOCK, COUNT_STOCK.
    Provide the action name and any parameters like SKU, quantity, or location.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          action: { type: Type.STRING },
          params: {
            type: Type.OBJECT,
            properties: {
              sku: { type: Type.STRING },
              quantity: { type: Type.NUMBER },
              location: { type: Type.STRING },
              targetLocation: { type: Type.STRING }
            }
          }
        }
      }
    }
  });
  
  return JSON.parse(response.text);
};
