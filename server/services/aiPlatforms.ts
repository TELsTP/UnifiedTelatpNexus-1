import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import type { Platform } from "@shared/schema";

export interface AIResponse {
  content: string;
  responseTime: number;
  error?: string;
}

export class AIPlatformService {
  private openai: OpenAI | null = null;
  private anthropic: Anthropic | null = null;
  private gemini: GoogleGenAI | null = null;
  private mistral: OpenAI | null = null; // Mistral uses OpenAI-compatible API

  constructor() {
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    
    if (process.env.ANTHROPIC_API_KEY) {
      this.anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    }
    
    if (process.env.GEMINI_API_KEY) {
      this.gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    
    if (process.env.MISTRAL_API_KEY) {
      this.mistral = new OpenAI({
        apiKey: process.env.MISTRAL_API_KEY,
        baseURL: "https://api.mistral.ai/v1"
      });
    }
  }

  async sendMessage(platform: Platform, message: string, conversationHistory: any[] = []): Promise<AIResponse> {
    const startTime = Date.now();
    
    try {
      let content: string;
      
      switch (platform.type) {
        case "openai":
          content = await this.sendToOpenAI(message, conversationHistory);
          break;
        case "anthropic":
          content = await this.sendToAnthropic(message, conversationHistory);
          break;
        case "gemini":
          content = await this.sendToGemini(message, conversationHistory);
          break;
        case "mistral":
          content = await this.sendToMistral(message, conversationHistory);
          break;
        case "manus":
          content = await this.sendToManus(message, platform);
          break;
        case "perplexity":
          content = await this.sendToPerplexity(message, conversationHistory);
          break;
        default:
          throw new Error(`Unsupported platform type: ${platform.type}`);
      }
      
      const responseTime = Date.now() - startTime;
      return { content, responseTime };
    } catch (error: any) {
      const responseTime = Date.now() - startTime;
      return {
        content: "",
        responseTime,
        error: error.message || "Unknown error occurred"
      };
    }
  }

  private async sendToOpenAI(message: string, history: any[]): Promise<string> {
    if (!this.openai) {
      throw new Error("OpenAI API key not configured");
    }

    const messages = [
      ...history.map((msg: any) => ({
        role: msg.type === "user" ? "user" : "assistant",
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await this.openai.chat.completions.create({
      model: "gpt-4",
      messages: messages as any,
      max_tokens: 2000,
    });

    return response.choices[0]?.message?.content || "No response generated";
  }

  private async sendToAnthropic(message: string, history: any[]): Promise<string> {
    if (!this.anthropic) {
      throw new Error("Anthropic API key not configured");
    }

    const systemMessages = history.filter((msg: any) => msg.type === "system");
    const conversationMessages = history.filter((msg: any) => msg.type !== "system");

    const messages = [
      ...conversationMessages.map((msg: any) => ({
        role: msg.type === "user" ? "user" : "assistant",
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await this.anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: messages as any,
      system: systemMessages.length > 0 ? systemMessages[0].content : undefined
    });

    const contentBlock = response.content[0];
    return contentBlock.type === "text" ? contentBlock.text : "No response generated";
  }

  private async sendToGemini(message: string, history: any[]): Promise<string> {
    if (!this.gemini) {
      throw new Error("Gemini API key not configured");
    }

    const model = this.gemini.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
    
    const chatHistory = history.map((msg: any) => ({
      role: msg.type === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history: chatHistory,
    });

    const result = await chat.sendMessage(message);
    return result.response.text();
  }

  private async sendToMistral(message: string, history: any[]): Promise<string> {
    if (!this.mistral) {
      throw new Error("Mistral API key not configured");
    }

    const messages = [
      ...history.map((msg: any) => ({
        role: msg.type === "user" ? "user" : "assistant",
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await this.mistral.chat.completions.create({
      model: "mistral-large-latest",
      messages: messages as any,
      max_tokens: 2000,
    });

    return response.choices[0]?.message?.content || "No response generated";
  }

  private async sendToManus(message: string, platform: Platform): Promise<string> {
    // Manus integration - currently placeholder until user provides Manus API details
    // This would connect to the Manus AI platform when available
    const manusConfig = platform.config as any;
    
    if (!manusConfig?.apiEndpoint) {
      throw new Error("Manus API endpoint not configured. Please configure Manus in platform settings.");
    }

    // Placeholder for Manus API call
    // Once Manus API documentation is available, implement actual API call here
    throw new Error("Manus integration pending - awaiting API documentation");
  }

  private async sendToPerplexity(message: string, history: any[]): Promise<string> {
    // Perplexity uses OpenAI-compatible API
    const perplexityKey = process.env.PERPLEXITY_API_KEY;
    
    if (!perplexityKey) {
      throw new Error("Perplexity API key not configured");
    }

    const perplexity = new OpenAI({
      apiKey: perplexityKey,
      baseURL: "https://api.perplexity.ai"
    });

    const messages = [
      ...history.map((msg: any) => ({
        role: msg.type === "user" ? "user" : "assistant",
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await perplexity.chat.completions.create({
      model: "llama-3.1-sonar-large-128k-online",
      messages: messages as any,
    });

    return response.choices[0]?.message?.content || "No response generated";
  }

  getAvailablePlatforms(): string[] {
    const platforms: string[] = [];
    
    if (this.openai) platforms.push("openai");
    if (this.anthropic) platforms.push("anthropic");
    if (this.gemini) platforms.push("gemini");
    if (this.mistral) platforms.push("mistral");
    if (process.env.PERPLEXITY_API_KEY) platforms.push("perplexity");
    
    // Manus will be available when configured
    platforms.push("manus");
    
    return platforms;
  }
}

export const aiPlatformService = new AIPlatformService();
