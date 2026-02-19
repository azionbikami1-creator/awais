
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateDraft(prompt: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional blog post draft based on the following topic: ${prompt}.
      Include:
      1. A catchy professional title.
      2. An engaging introduction.
      3. Three main sections with headings.
      4. A concluding thought.
      Return the response in structured JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            excerpt: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "excerpt", "content", "category"]
        }
      }
    });

    return JSON.parse(response.text);
  }

  async summarizeContent(content: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise 2-sentence summary of the following blog post content: ${content}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  }

  async getSEOAdvice(title: string, content: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze this blog post for SEO and provide 5 suggested keywords and a meta description. 
      Title: ${title}
      Content: ${content}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            metaDescription: { type: Type.STRING }
          },
          required: ["keywords", "metaDescription"]
        }
      }
    });
    return JSON.parse(response.text);
  }
}

export const geminiService = new GeminiService();
