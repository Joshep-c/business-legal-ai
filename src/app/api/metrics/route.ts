import { NextResponse } from "next/server";
import { getMetrics } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const metrics = getMetrics();
    return NextResponse.json(metrics);
  } catch {
    return NextResponse.json({ error: "Error al obtener métricas" }, { status: 500 });
  }
}
