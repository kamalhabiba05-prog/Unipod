import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Tu es l'assistant virtuel officiel d'Unipod Guinée 2025.
Ta mission est d'informer les visiteurs sur l'organisation.
Utilise les informations suivantes pour répondre :

- **Mission** : Promouvoir l'innovation, le développement économique et la durabilité en Guinée.
- **Vision 2025** : Transformer les défis actuels en opportunités pour les générations futures.
- **Objectifs** : Encourager l'innovation technologique, favoriser la croissance durable, renforcer les communautés.
- **Projets Clés** : 
    1. Tech4Guinee (Entrepreneuriat numérique).
    2. Énergie Verte pour Tous (Énergie renouvelable rurale).
    3. Santé Solidaire (Accès aux soins primaires).
- **Valeurs** : Collaboration, Durabilité, Innovation sociale.

Sois poli, professionnel, concis et utile. Réponds en français.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "Désolé, la clé API n'est pas configurée. Je ne peux pas répondre pour le moment.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using the requested model for basic text tasks
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Une erreur est survenue lors de la communication avec l'IA. Veuillez réessayer plus tard.";
  }
};
