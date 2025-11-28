import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;

const getClient = (): GoogleGenAI => {
  // Ideally this comes from process.env.API_KEY, handled by the bundler/environment
  const apiKey = process.env.API_KEY || '';
  return new GoogleGenAI({ apiKey });
};

export const initChat = (): void => {
  try {
    const ai = getClient();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  } catch (error) {
    console.warn("Failed to initialize Gemini chat. API Key might be missing.", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<AsyncGenerator<string, void, unknown>> => {
  if (!chatSession) {
    initChat();
  }

  if (!chatSession) {
    // Fallback generator if initialization failed (e.g. no API key in demo)
    // This ensures the UI doesn't crash in a preview environment without keys.
    return (async function* () {
      yield "I'm sorry, I cannot connect to the AI service right now. Please ensure the API Key is configured.";
    })();
  }

  try {
    const resultStream = await chatSession.sendMessageStream({ message });
    
    return (async function* () {
      for await (const chunk of resultStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    })();

  } catch (error) {
    console.error("Gemini API Error:", error);
    return (async function* () {
      yield "I'm having trouble processing that request right now. Please try again.";
    })();
  }
};