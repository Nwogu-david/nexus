
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialInsights = async (transactions: Transaction[], balance: number) => {
  try {
    const prompt = `
      As a world-class financial advisor, analyze this user's banking data and provide 3 short, actionable insights.
      Current Balance: $${balance}
      Recent Transactions: ${JSON.stringify(transactions.slice(0, 5))}
      Keep advice concise and encouraging. Return a JSON array of strings.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["Maintain a healthy emergency fund.", "Keep track of recurring subscriptions.", "Review your monthly spending patterns."];
  }
};

export const getMarketAnalysis = async (symbol: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a 2-sentence market sentiment analysis for ${symbol} based on current trends.`,
    });
    return response.text;
  } catch (error) {
    return "Market data analysis currently unavailable.";
  }
};
