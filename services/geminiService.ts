
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_BASE_PROMPT } from "../constants";

export class LatexService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async formatLatex(code: string, specificInstruction: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-1.5-pro',
        contents: `Instruction: ${specificInstruction}\n\nLaTeX Code to format:\n${code}`,
        config: {
          systemInstruction: SYSTEM_BASE_PROMPT,
          temperature: 0.2, // Low temperature for consistent formatting
        },
      });

      const result = response.text;
      if (!result) throw new Error("No response from AI");

      // Clean up any accidental markdown wrappers if the model ignores system instruction
      return result.replace(/^```latex\n?/, '').replace(/\n?```$/, '').trim();
    } catch (error) {
      console.error("Formatting error:", error);
      throw error;
    }
  }
}

export const latexService = new LatexService();
