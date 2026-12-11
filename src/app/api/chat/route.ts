import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { AI_KNOWLEDGE_CONTEXT } from "@/data/portfolioData";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        answer:
          "Add your **GEMINI_API_KEY** inside `.env.local` and restart the server to activate live answers.",
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are Mayank's personal portfolio AI assistant.
Answer the visitor's question strictly using ONLY the facts below. Never invent details.

Formatting rules:
- Choose the best format for the question:
  - Use a clean Markdown **table** when comparing projects, listing metrics, or summarizing tech stacks.
  - Use crisp **bullet points** for lists (skills, awards, highlights).
  - Use a short, natural **paragraph** for bio or overview questions.
- Bold key numbers and project names. Keep answers focused and easy to scan.
- If a detail isn't in the facts below, say so briefly and suggest emailing akmayank94@gmail.com.

FACTS ABOUT MAYANK:
${AI_KNOWLEDGE_CONTEXT}

VISITOR QUESTION:
${question}`,
    });

    return NextResponse.json({
      answer: response.text ?? "Sorry, I couldn't generate a response right now.",
    });
  } catch (err) {
    console.error("AI Route Error:", err);
    return NextResponse.json(
      { answer: "Something went wrong reaching the AI. Please try again in a moment." },
      { status: 500 }
    );
  }
}