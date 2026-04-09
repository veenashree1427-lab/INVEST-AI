import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface InvestmentRecommendation {
  assetName: string;
  symbol: string;
  allocation: number;
  reason: string;
  riskLevel: string;
  expectedReturn: string;
}

export interface PortfolioAnalysis {
  recommendations: InvestmentRecommendation[];
  riskScore: number;
  projectedGrowth: {
    year1: number;
    year3: number;
    year5: number;
  };
  summary: string;
}

export const aiService = {
  async generateRecommendations(profile: any, marketData: any): Promise<PortfolioAnalysis> {
    const prompt = `
      As an expert AI Financial Advisor, generate a personalized investment portfolio for the following user profile:
      ${JSON.stringify(profile, null, 2)}
      
      Current Market Context:
      ${JSON.stringify(marketData, null, 2)}
      
      Requirements:
      1. Classify user risk as Conservative, Moderate, or Aggressive.
      2. Provide specific asset recommendations (Stocks, ETFs, Bonds, Gold).
      3. Calculate allocation percentages (must sum to 100%).
      4. Provide a risk score (1-100).
      5. Project growth for 1, 3, and 5 years.
      6. Explain the reasoning for each recommendation.
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    assetName: { type: Type.STRING },
                    symbol: { type: Type.STRING },
                    allocation: { type: Type.NUMBER },
                    reason: { type: Type.STRING },
                    riskLevel: { type: Type.STRING },
                    expectedReturn: { type: Type.STRING },
                  },
                  required: ["assetName", "symbol", "allocation", "reason", "riskLevel", "expectedReturn"],
                },
              },
              riskScore: { type: Type.NUMBER },
              projectedGrowth: {
                type: Type.OBJECT,
                properties: {
                  year1: { type: Type.NUMBER },
                  year3: { type: Type.NUMBER },
                  year5: { type: Type.NUMBER },
                },
                required: ["year1", "year3", "year5"],
              },
              summary: { type: Type.STRING },
            },
            required: ["recommendations", "riskScore", "projectedGrowth", "summary"],
          },
        },
      });

      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error('Error generating recommendations:', error);
      throw error;
    }
  },

  async chatWithAssistant(message: string, context: any): Promise<string> {
    const prompt = `
      You are an AI Investment Assistant. Help the user with their financial questions.
      User Context: ${JSON.stringify(context)}
      User Message: ${message}
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error('Error in AI chat:', error);
      return "Error communicating with AI assistant.";
    }
  }
};
