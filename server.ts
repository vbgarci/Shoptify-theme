import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client server-side only
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Endpoints

  // 1. Interactive Creator Chat Simulator
  app.post("/api/creator-chat", async (req, res) => {
    try {
      const { message, creatorName, creatorRole, creatorBio, contextProductTitle } = req.body;

      if (!message || !creatorName) {
        return res.status(400).json({ error: "Missing message or creatorName parameter." });
      }

      const systemInstruction = `You are ${creatorName}, ${creatorRole}.
Your bio: ${creatorBio}.
${contextProductTitle ? `A user is asking you a question regarding your masterclass/product titled "${contextProductTitle}".` : ''}
Speak to the user in a warm, encouraging, humble, and deeply artisanal tone. You are deeply passionate about traditional crafting, sustainable design, slow living, and creative sharing.
Respond to the user's message concisely, keeping your character. Limit your response to 2 short paragraphs maximum. Avoid robotic AI phrases or standard greetings like "As an AI, ...".`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.8,
        }
      });

      const responseText = response.text || "I appreciate your curiosity! Let's keep exploring our crafts together.";
      res.json({ reply: responseText });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ 
        error: "Failed to fetch response from creator simulator.",
        details: error?.message || String(error)
      });
    }
  });

  // 2. Creator Auto-Reply Suggestion for reviews and feedback
  app.post("/api/suggest-reply", async (req, res) => {
    try {
      const { userComment, rating, creatorName } = req.body;

      if (!userComment) {
        return res.status(400).json({ error: "Missing userComment parameter." });
      }

      const prompt = `Review from a user: "${userComment}" with rating ${rating || 5} stars.
Write a sweet, short response (1-2 sentences) from the creator ${creatorName || 'Amara Habib'} thanking the user and acknowledging their words in a warm, artisanal tone. Keep it humble.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });

      const reply = response.text?.trim() || "Thank you so much for your kind words! I am thrilled you enjoyed it.";
      res.json({ reply });
    } catch (error: any) {
      console.error("Gemini API suggest-reply error:", error);
      res.status(500).json({ 
        error: "Failed to generate suggested reply.",
        details: error?.message || String(error)
      });
    }
  });

  // 3. AI-Assisted product description generator for Creator Studio
  app.post("/api/generate-description", async (req, res) => {
    try {
      const { title, category, price } = req.body;

      if (!title) {
        return res.status(400).json({ error: "Missing title parameter." });
      }

      const prompt = `Generate a captivating, poetic, and highly descriptive sales description (around 3-4 sentences) for an artisanal digital product.
Title: "${title}"
Category: "${category || 'digital'}"
Price: "$${price || '45'}"
Highlight the warm human touch, the mindful design, and the slow-crafted excellence. Don't use spammy sales words, make it sound authentic and premium.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.8,
        }
      });

      const description = response.text?.trim() || "An organic journey into the craft, detailed and slow-crafted for high-end creators.";
      res.json({ description });
    } catch (error: any) {
      console.error("Gemini API generate-description error:", error);
      res.status(500).json({ 
        error: "Failed to generate product description.",
        details: error?.message || String(error)
      });
    }
  });

  // Vite middleware setup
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
