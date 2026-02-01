
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateHomework(topic: string, gradeLevel: string): Promise<{ title: string; description: string; mentorNote: string }> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Create an engaging learning journey for a ${gradeLevel} student about ${topic}. Include a title, a supportive description, and a short encouraging 'mentorNote' to inspire the student.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            mentorNote: { type: Type.STRING, description: "A warm, encouraging sentence for the student." }
          },
          required: ["title", "description", "mentorNote"],
        },
      },
    });

    try {
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return { 
        title: "Exploring " + topic, 
        description: response.text || "Let's learn together!",
        mentorNote: "You've got this! Every step forward is a victory."
      };
    }
  }

  async getDailyInspiration(): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me one short, powerful motivational quote for a student to start their day with a growth mindset. No author name needed, just the quote.",
      config: {
        systemInstruction: "You are a kind and wise mentor at Nermarai Tuition.",
      }
    });
    return response.text || "Believe in your potential to grow.";
  }
}

export const geminiService = new GeminiService();
