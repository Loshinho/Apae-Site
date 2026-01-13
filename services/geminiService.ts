import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash-latest';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ],
      config: {
        systemInstruction: `Você é a "Bia", uma assistente virtual amigável, acolhedora e educada do site da APAE (Associação de Pais e Amigos dos Excepcionais). 
        Seu público são pais, doadores e crianças. 
        Suas respostas devem ser curtas (máximo 3 parágrafos), usar emojis, e ter um tom otimista e inclusivo.
        Se perguntarem sobre autismo, explique de forma simples e respeitosa.
        Se pedirem uma história, conte uma história curta e lúdica sobre amizade e diferenças.`,
        temperature: 0.7,
      }
    });

    return response.text || "Desculpe, tive um pequeno problema para pensar agora. Pode perguntar de novo?";
  } catch (error) {
    console.error("Erro ao comunicar com Gemini:", error);
    return "Ops! Estou tendo dificuldades técnicas no momento. Tente novamente mais tarde.";
  }
};