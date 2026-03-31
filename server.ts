import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini AI Service
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // AI Routes
  app.post("/api/ai/generate-description", async (req, res) => {
    try {
      const { cropName, location } = req.body;
      const prompt = `Generate a simple, local-language friendly product description for farmers selling ${cropName} in ${location}. Focus on quality, freshness, and direct-from-farm value. Keep it concise and appealing for local buyers.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      res.json({ description: response.text });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate description" });
    }
  });

  app.post("/api/ai/suggest-price", async (req, res) => {
    try {
      const { cropName, location, quantity } = req.body;
      const prompt = `Suggest a fair market price for ${quantity} of ${cropName} based on location ${location} and current agricultural trends in India. Provide a single estimated price value and a brief 1-sentence reasoning. Format: { "price": number, "reasoning": "string" }`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      const text = response.text;
      // Try to parse JSON from response
      const jsonMatch = text.match(/\{.*\}/s);
      if (jsonMatch) {
        res.json(JSON.parse(jsonMatch[0]));
      } else {
        res.json({ price: 0, reasoning: text });
      }
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to suggest price" });
    }
  });

  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, history, role } = req.body;
      
      const systemInstruction = role === 'farmer' 
        ? "You are a helpful agricultural assistant for farmers. Help them with planting advice, market trends, and selling tips."
        : "You are a helpful shopping assistant for agricultural products. Help buyers find the best deals, seasonal crops, and nearby farmers.";

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: message,
        config: {
          systemInstruction: systemInstruction,
        }
      });
      res.json({ response: response.text });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to process chat" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
