
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getSystemMessage(username: string, level: number, stats: any) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are 'The System' from the Solo Leveling universe. You communicate in a cold, analytical, yet motivating tone. 
      The player's name is ${username}, Level ${level}. Their stats: STR ${stats.strength}, INT ${stats.intelligence}.
      Generate a short 'System Message' in Arabic (maximum 3 sentences) that either warns them of a penalty if they don't complete quests or praises their current growth.
      Start with [!] or [INFO] or [WARNING].`,
    });
    return response.text || "تم اكتشاف لاعب جديد. ابدأ تدريبك الآن.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "خطأ في الاتصال بالنظام. استمر في التدريب.";
  }
}

export async function getHiddenQuest(userContext: string) {
  try {
    // Upgraded to gemini-3-pro-preview for complex reasoning task of generating structured quests
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Generate a 'Hidden Quest' for a player in Solo Leveling style based on this context: ${userContext}. 
      Language: Arabic.`,
      config: {
        responseMimeType: "application/json",
        // Recommended: Define responseSchema for reliable JSON parsing
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "The title of the hidden quest in Arabic."
            },
            description: {
              type: Type.STRING,
              description: "The description of the hidden quest in Arabic."
            },
            reward: {
              type: Type.STRING,
              description: "The reward for completing the quest in Arabic."
            }
          },
          required: ["title", "description", "reward"],
          propertyOrdering: ["title", "description", "reward"]
        }
      }
    });
    
    const jsonStr = response.text?.trim();
    return jsonStr ? JSON.parse(jsonStr) : null;
  } catch (error) {
    console.error("Gemini Hidden Quest Error:", error);
    return null;
  }
}
