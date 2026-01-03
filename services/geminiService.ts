
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client using the environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGameTip = async (score: number, lines: number, difficulty: string) => {
  try {
    // Using gemini-3-flash-preview for basic text task (generating a tip).
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `玩家正在玩俄羅斯方塊。目前得分：${score}，消除行數：${lines}，難度：${difficulty}。請給出一句簡短、幽默且具有激勵性的繁體中文建議或加油的話（20字以內）。`,
    });
    // The response object features a .text property (not a method) that directly returns the generated string.
    return response.text || "加油！保持冷靜！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "專注在底部的空隙！";
  }
};
