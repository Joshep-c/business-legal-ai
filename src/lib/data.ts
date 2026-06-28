import { v4 as uuidv4 } from "uuid";
import type { Category, Consultation, EstadoConsulta, MetricsResponse } from "@/types";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "src/data/consultations.json");

function readAll(): Consultation[] {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as Consultation[];
}

function writeAll(data: Consultation[]): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function getConsultations(): Consultation[] {
  return readAll();
}

export function getConsultationById(id: string): Consultation | undefined {
  return readAll().find((c) => c.id === id);
}

export function saveConsultation(input: Omit<Consultation, "id" | "createdAt" | "updatedAt">): Consultation {
  const all = readAll();
  const now = new Date().toISOString();
  const consultation: Consultation = { id: uuidv4(), ...input, createdAt: now, updatedAt: now };
  all.push(consultation);
  writeAll(all);
  return consultation;
}

export function updateConsultationStatus(id: string, estado: EstadoConsulta): Consultation | null {
  const all = readAll();
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], estado, updatedAt: new Date().toISOString() };
  writeAll(all);
  return all[idx];
}

export function getMetrics(): MetricsResponse {
  const all = readAll();
  const byCategory = {} as Record<Category, number>;
  const byStatus = {} as Record<EstadoConsulta, number>;
  const categories: Category[] = ["laboral", "tributario", "corporativo", "contratos", "comercial", "propiedad-intelectual"];
  const statuses: EstadoConsulta[] = ["pendiente", "respondido", "derivado", "cerrado"];

  for (const cat of categories) byCategory[cat] = 0;
  for (const st of statuses) byStatus[st] = 0;

  for (const c of all) {
    byCategory[c.categoria] = (byCategory[c.categoria] || 0) + 1;
    byStatus[c.estado] = (byStatus[c.estado] || 0) + 1;
  }

  const sorted = [...all].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return { total: all.length, byCategory, byStatus, consultations: all, recent: sorted.slice(0, 5) };
}
