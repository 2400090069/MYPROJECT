
import { GoogleGenAI, Type } from "@google/genai";

export const getAchievementInsights = async (achievements: string) => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey === 'undefined') return null;

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these student achievements and provide a professional summary and career path suggestion: ${achievements}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            topSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            careerRecommendation: { type: Type.STRING }
          },
          required: ['summary', 'topSkills', 'careerRecommendation']
        }
      }
    });

    let text = response.text?.trim();
    
    // Safety check for empty or literal "undefined" responses
    if (!text || text === 'undefined' || text === 'null') {
      return null;
    }

    // Cleaning markdown wrappers
    if (text.startsWith('```')) {
        text = text.replace(/^```json\s*|```\s*$/g, '').trim();
    }
    
    try {
        return JSON.parse(text);
    } catch (parseError) {
        console.warn("Malformed JSON response from Gemini:", text);
        return null;
    }
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return null;
  }
};
