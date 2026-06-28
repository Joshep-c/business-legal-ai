import { NextRequest, NextResponse } from "next/server";
import { classifyConsult } from "@/lib/classifier";
import { buildSystemPrompt, callNvidiaAI } from "@/lib/ai";
import { saveConsultation } from "@/lib/data";
import { getMockResponse } from "@/lib/responses";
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

    const systemPrompt = buildSystemPrompt(category);
    const aiResponse = await callNvidiaAI([
      { role: "system", content: systemPrompt },
      { role: "user", content: consulta },
    ]);

    const estado = shouldDerive ? "derivado" : "respondido";
    const respuesta = shouldDerive
      ? CONTEXT.asesor
      : (aiResponse?.content ?? getMockResponse(category));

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
