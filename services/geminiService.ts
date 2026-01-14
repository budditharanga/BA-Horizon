
import { GoogleGenAI, Type } from "@google/genai";
import { AIPivotResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getCareerPivotAdvice(
  currentRole: string,
  targetRole: string,
  interests: string[]
): Promise<AIPivotResponse> {
  const prompt = `Analyze the career transition from ${currentRole} to ${targetRole}. 
  The candidate is interested in: ${interests.join(', ')}.
  Provide a professional rationale, list missing skills, a step-by-step action plan, and certifications.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rationale: { type: Type.STRING },
          skillGaps: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          actionPlan: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          suggestedCertifications: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
        },
        required: ["rationale", "skillGaps", "actionPlan", "suggestedCertifications"],
      },
    },
  });

  return JSON.parse(response.text || '{}') as AIPivotResponse;
}
