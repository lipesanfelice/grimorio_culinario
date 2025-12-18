import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let aiInstance: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getAI = () => {
  if (!aiInstance) {
    // API key must be strictly from process.env.API_KEY as per guidelines
    // We assume the environment variable is available.
    aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiInstance;
};

export const initializeChat = () => {
  const ai = getAI();
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return chatSession;
};

export const sendMessageToAI = async (message: string, context?: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }

  try {
    const fullMessage = context 
      ? `[Contexto Atual: O usuário está vendo a seguinte receita:\n${context}]\n\nPergunta do usuário: ${message}`
      : message;

    const response = await chatSession!.sendMessage({ message: fullMessage });
    return response.text || "Desculpe, não consegui processar sua resposta.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "O Chef está tirando um cochilo. Tente novamente em alguns segundos.";
  }
};
