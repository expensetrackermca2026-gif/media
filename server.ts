import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Google GenAI client securely
const apiKeyForAI = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKeyForAI) {
  ai = new GoogleGenAI({
    apiKey: apiKeyForAI,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

app.use(express.json());

// 1. Treatment Planner Endpoint using Gemini 3.5 Flash with responseSchema
app.post("/api/treatment-planner", async (req, res) => {
  try {
    const { prompt, durationCode, targetAudience } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: "Missing creative prompt overview!" });
    }

    if (!ai) {
      // Return a graceful cinematic mock if Gemini key is not yet set
      console.warn("GEMINI_API_KEY not found in environment. Generating premium fallback treatment.");
      return res.json({
        title: "Spectra: The Neon Awakening",
        concept: `A high-contrast cinematic experience based on '${prompt}' tailored for ${targetAudience || 'general luxury audiences'}.`,
        style: "Moody dark-cyberpunk elements paired with dramatic, anamorphic flares. Apple + Awwwards minimalism.",
        colors: ["#020617", "#0ea5e9", "#f43f5e", "#10b981"],
        lighting: "Hard key lights with moody neon cyan and magenta backlighting, filtered with heavy particulate haze.",
        audioVibe: "Deep modular synthesizer bass lines mixed with glass fractures and soaring organic strings.",
        recommendedEquipment: ["RED V-Raptor 8K VV Cinema Package", "Cooke Anamorphic/i 5-Lens Set", "DJI Ronin 2 3-Axis Stabilizer Pro"],
        scenes: [
          {
            number: 1,
            shotType: "EXTREME WIDE SHIFT",
            description: "Opening shot focusing on extreme scale. Dark fog covers the ground as a clean neon light slices the screen horizontally.",
            vibe: "Tense anticipation"
          },
          {
            number: 2,
            shotType: "CLOSE ANAMORPHIC MACRO",
            description: "Talent looks directly into lens, back-lit with a vibrant cyan soft box. Anamorphic lens distortion shapes local glow.",
            vibe: "Intimate and striking"
          },
          {
            number: 3,
            shotType: "DYNAMIC STEADYCAM TRACK",
            description: "Speed sweep track chasing talent as the surrounding objects fade out into a motion blur gradient background.",
            vibe: "High momentum"
          }
        ]
      });
    }

    const aiPrompt = `Generate a cinematic production treatment details for a movie/marketing campaign based on this concept description: "${prompt}" and these specs: Duration Category: ${durationCode || '60 seconds'}, Target Audience: ${targetAudience || 'premium collectors'}. Customize the colors with hex codes, lighting, sound design, and define a scene sequence with 3 key shots. Under 'recommendedEquipment', pick from: ["RED V-Raptor 8K VV Cinema Package", "ARRI Alexa Mini LF Starter Pack", "Cooke Anamorphic/i 5-Lens Set", "DJI Ronin 2 3-Axis Stabilizer Pro"].`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: aiPrompt,
      config: {
        systemInstruction: "You are a world-class cinematic director and commercial treatment designer. You write evocative, design-oriented visual breakdowns and recommend specific high-end lenses and cinema cameras.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "concept", "style", "colors", "lighting", "audioVibe", "recommendedEquipment", "scenes"],
          properties: {
            title: {
              type: Type.STRING,
              description: "A striking, poetic, professional cinematic title for the proposed project.",
            },
            concept: {
              type: Type.STRING,
              description: "Elegant, high-concept summary detailing the core theme and storytelling arc.",
            },
            style: {
              type: Type.STRING,
              description: "Specific styling descriptions (e.g. Awwwards elegant, dark-ambient, vintage analog glow).",
            },
            colors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 4 color hex code accents that represent the film's palette.",
            },
            lighting: {
              type: Type.STRING,
              description: "Evocative lighting plans (e.g. Rembrandt key light with cyan particulate haze).",
            },
            audioVibe: {
              type: Type.STRING,
              description: "Details of custom sound design, ambient scores, synth frequencies, or Foley requirements.",
            },
            recommendedEquipment: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of recommended equipment, ideally matching one or more of ARRI, RED, Cooke, or Ronin stabilizers.",
            },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["number", "shotType", "description", "vibe"],
                properties: {
                  number: { type: Type.INTEGER },
                  shotType: { type: Type.STRING },
                  description: { type: Type.STRING },
                  vibe: { type: Type.STRING },
                }
              }
            }
          }
        }
      }
    });

    const parsedJson = JSON.parse(response.text || "{}");
    return res.json(parsedJson);

  } catch (error: any) {
    console.error("Gemini Treatment API Failure:", error);
    return res.status(500).json({ error: error.message || "Failed generating creative concept" });
  }
});

// 2. Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", apiKeysSet: !!apiKeyForAI });
});

// Configure Vite or Serve Static build
async function startServer() {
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
    console.log(`Express Cinematic Server is active on port ${PORT}`);
  });
}

startServer();
