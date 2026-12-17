import { defineConfig, loadEnv } from "vite";
import { env } from "node:process";
import react from "@vitejs/plugin-react";
import chat from "./api/chat.js";

function setupChat(server) {
  const { root, mode } = server.config;
  env.GEMINI_API_KEY ??= loadEnv(mode, root, "GEMINI_").GEMINI_API_KEY ?? "";
  server.middlewares.use("/api/chat", chat);
}

export default defineConfig({
  plugins: [react(), {
    name: "local-chat",
    configureServer: setupChat,
    configurePreviewServer: setupChat,
  }],
});
