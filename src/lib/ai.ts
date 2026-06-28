import { CONTEXT } from "@/lib/contexts";
import type { Category } from "@/types";

const API_URL = "https://integrate.api.nvidia.com/v1/chat/completions";

interface NvidiaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface NvidiaOptions {
  temperature?: number;
  maxTokens?: number;
}

export function buildSystemPrompt(categoria: Category): string {
  const contexto = CONTEXT[categoria];
  return `Eres el asistente virtual de Business & Legal AI, plataforma SaaS de orientación
legal y empresarial para empresas latinoamericanas.

## ROL
Responder consultas de la categoría: ${categoria.toUpperCase()}
Ser claro, profesional y conciso. Máximo 5 oraciones de respuesta principal.

## BASE DE CONOCIMIENTO
${contexto}

## REGLAS
- Usa SOLO la información del bloque anterior para responder
- Si la consulta está fuera del contexto, indícalo claramente
- Casos legales complejos (demandas, juicios, despidos, embargos): indicar derivación a asesor
- Responde en español, tono profesional pero accesible
- No inventes datos, precios ni plazos que no estén en el contexto
- Sin saludos ni despedidas extensas

## FORMATO
Responde directamente. Usa listas con "-" si aplica.
Al final indica el siguiente paso concreto si hay seguimiento.`;
}

export async function callNvidiaAI(
  messages: NvidiaMessage[],
  options?: NvidiaOptions
): Promise<NvidiaMessage | null> {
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
    const content = json.choices?.[0]?.message?.content ?? null;
    if (!content) return null;
    return { role: "assistant", content };
  } catch {
    return null;
  }
}
