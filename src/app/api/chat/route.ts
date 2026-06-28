import { NextRequest, NextResponse } from "next/server";
import { classify } from "@/lib/classifier";
import { generateResponse } from "@/lib/ai";
import { saveConsultation } from "@/lib/data";
import { getMockResponse } from "@/lib/responses";
import type { ChatPayload, ChatResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: ChatPayload = await request.json();

    if (!body.consulta || !body.usuario) {
      return NextResponse.json({ error: "consulta y usuario son requeridos" }, { status: 400 });
    }

    const { categoria, derivado } = classify(body.consulta);
    const respuesta = await generateResponse(categoria, body.consulta, getMockResponse(categoria));
    const estado = derivado ? "derivado" : "respondido";

    const saved = saveConsultation({
      categoria,
      consulta: body.consulta,
      respuesta,
      estado,
      usuario: body.usuario,
    });

    const result: ChatResponse = {
      consultaId: saved.id,
      categoria,
      respuesta,
      estado,
      derivado,
    };

    return NextResponse.json(result, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
