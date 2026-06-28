import { NextRequest, NextResponse } from "next/server";
import { classifyConsult } from "@/lib/classifier";
import { saveConsultation } from "@/lib/data";
import { RESPONSES } from "@/lib/responses";
import { CONTEXT } from "@/lib/contexts";
import type { Category } from "@/types";

const VALID_CATEGORIES: Category[] = ["servicios", "legal", "tramites", "eventos", "cotizar", "asesor"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, contacto, empresa, tipo_usuario, consulta } = body;
    const categoriaParam = body.categoria as string;

    if (!nombre || !contacto || !consulta) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
    }

    const buttonCategory = VALID_CATEGORIES.includes(categoriaParam as Category)
      ? (categoriaParam as Category)
      : "servicios";

    const { category, shouldDerive } = classifyConsult(consulta, buttonCategory);
    const contexto = CONTEXT[category];

    const systemPrompt = `Eres el asistente virtual de Business & Legal AI.

## CATEGORÍA ACTIVA
${category.toUpperCase()}

## BASE DE CONOCIMIENTO (contexto recuperado)
${contexto}

## REGLAS
- Usa SOLO la información del bloque anterior
- Casos complejos legales (demandas, juicios, despidos, embargos): derivar a asesor
- Responde en español, profesional y conciso, máximo 5 oraciones
- No inventes datos ni precios fuera del contexto
- Sin saludos extensos`;

    let respuesta: string;

    if (shouldDerive) {
      respuesta = RESPONSES["asesor"];
    } else {
      const apiKey = process.env.NVIDIA_API_KEY;
      if (apiKey) {
        try {
          const aiRes = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: process.env.NVIDIA_MODEL ?? "meta/llama-3.3-70b-instruct",
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: consulta },
              ],
              temperature: 0.2,
              top_p: 0.7,
              max_tokens: 1024,
              stream: false,
            }),
          });

          if (aiRes.ok) {
            const data = await aiRes.json();
            respuesta = data.choices?.[0]?.message?.content ?? RESPONSES[category];
          } else {
            respuesta = RESPONSES[category];
          }
        } catch {
          respuesta = RESPONSES[category];
        }
      } else {
        respuesta = RESPONSES[category];
      }
    }

    const estado = shouldDerive ? "derivado" : "respondido";

    const saved = saveConsultation({
      nombre, empresa: empresa || "", contacto,
      tipo_usuario: tipo_usuario || "otro",
      categoria: category, consulta, respuesta, estado,
    });

    return NextResponse.json({ respuesta, estado, id: saved.id, categoria: category });
  } catch {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
