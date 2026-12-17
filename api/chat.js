import { GoogleGenAI } from "@google/genai";
import { env } from "node:process";
import systemPrompt from "../src/prompts/systemPrompt.js";
import knowledge from "../src/prompts/knowledge.js";

export default async function chat(req, res) {
  function respond(status, body) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(body));
  }

  if (req.method !== "POST") return respond(405, { error: "POST required" });
  if (!req.headers["content-type"]?.startsWith("application/json")) {
    return respond(415, { error: "JSON required" });
  }

  let message;
  try {
    let body = req.body;
    if (body === undefined) {
      body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 8192) return respond(413, { error: "Message too long" });
      }
    }
    if (typeof body === "string") body = JSON.parse(body);
    message = body?.message?.trim();
    if (!message || message.length > 1200) throw new Error();
  } catch {
    return respond(400, { error: "Send a message of 1–1200 characters" });
  }

  if (!env.GEMINI_API_KEY) return respond(503, { error: "Chat unavailable" });
  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt + "\n\n" + knowledge,
        maxOutputTokens: 1024,
      },
      contents: message,
    });
    if (!response.text) throw new Error();
    return respond(200, { reply: response.text });
  } catch {
    return respond(502, { error: "Chat unavailable" });
  }
}
