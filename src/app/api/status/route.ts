import { NextRequest, NextResponse } from "next/server";
import { updateConsultationStatus } from "@/lib/data";
import type { EstadoConsulta } from "@/types";

export async function PATCH(request: NextRequest) {
  try {
    const body: { id: string; estado: EstadoConsulta } = await request.json();

    if (!body.id || !body.estado) {
      return NextResponse.json({ error: "id y estado son requeridos" }, { status: 400 });
    }

    const validStates: EstadoConsulta[] = ["pendiente", "respondido", "derivado", "cerrado"];
    if (!validStates.includes(body.estado)) {
      return NextResponse.json({ error: "Estado inválido" }, { status: 400 });
    }

    const updated = updateConsultationStatus(body.id, body.estado);
    if (!updated) {
      return NextResponse.json({ error: "Consulta no encontrada" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
