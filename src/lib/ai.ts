import type { Category } from "@/types";
import { getMockResponse } from "./responses";

const API_URL = "https://integrate.api.nvidia.com/v1/chat/completions";

interface NvidiaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface NvidiaOptions {
  temperature?: number;
  maxTokens?: number;
}

function buildSystemPrompt(categoria: Category): string {
  return `Eres un asistente legal experto en derecho ${categoria} en Argentina. Responde consultas de forma clara, profesional y amigable. Proporciona información general basada en la legislación argentina vigente. Si el caso requiere asesoramiento personalizado, sugiere consultar con un abogado especializado. No brindes asesoramiento legal vinculante.`;
}

export async function callNvidiaAI(
  messages: NvidiaMessage[],
  options?: NvidiaOptions
): Promise<string | null> {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.NVIDIA_MODEL || "meta/llama-3.1-8b-instruct",
        messages,
        temperature: options?.temperature ?? 0.3,
        max_tokens: options?.maxTokens ?? 512,
      }),
    });

    if (!res.ok) return null;

    const json = await res.json();
    return json.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

export async function generateResponse(
  categoria: Category,
  consulta: string,
  fallback?: string
): Promise<string> {
  const systemPrompt = buildSystemPrompt(categoria);
  const aiResponse = await callNvidiaAI([
    { role: "system", content: systemPrompt },
    { role: "user", content: consulta },
  ]);

  return aiResponse ?? fallback ?? getMockResponse(categoria);
}
