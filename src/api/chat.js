import { GoogleGenAI } from "@google/genai";

import systemPrompt from "../prompts/systemPrompt";
import knowledge from "../prompts/knowledge";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function askAbhirup(userMessage) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      config: {
        systemInstruction: `
${systemPrompt}

${knowledge}
`,
      },

      contents: [
        {
          role: "user",
          parts: [
            {
              text: userMessage,
            },
          ],
        },
      ],
    });

    return response.text;
  } catch (err) {
    console.error(err);
    return "Sorry, something went wrong.";
  }
}