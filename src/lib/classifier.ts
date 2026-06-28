import type { Category } from "@/types";

const KEYWORDS: Record<Category, string[]> = {
  servicios: ["plan", "precio", "costo", "suscripción", "mensual", "básico", "pro", "enterprise", "cuánto cuesta", "tarifa", "pago", "facturación"],
  legal: ["demanda", "juicio", "contrato", "abogado", "indemnización", "despido", "cobranza", "sunat", "fiscalización", "laboral", "tributario", "penal", "deuda", "embargo", "sentencia", "notarial", "mintra", "liquidación"],
  tramites: ["ruc", "sunat", "sunarp", "indecon", "licencia", "funcionamiento", "registro", "marca", "certificado", "vigencia", "trámite", "formulario", "municipal", "escritura"],
  eventos: ["taller", "webinar", "evento", "charla", "conferencia", "capacitación", "mentoría", "julio", "agosto", "inscripción", "agenda"],
  cotizar: ["cotizar", "cotización", "demo", "presupuesto", "descuento", "plan anual", "piloto", "propuesta", "ongs", "educativas"],
  asesor: ["asesor", "derivar", "hablar con", "humano", "whatsapp", "urgencia", "contacto", "guardia", "historial"],
};

const DERIVACION_KEYWORDS = [
  "demanda", "juicio", "despido arbitrario", "embargo", "denuncia penal",
  "acciones legales", "carta notarial", "proceso judicial", "abogado",
];

export function classifyConsult(text: string, buttonCategory: Category): { category: Category; shouldDerive: boolean } {
  const lower = text.toLowerCase();

  let bestCategory: Category = buttonCategory;
  let maxScore = 0;

  for (const [cat, words] of Object.entries(KEYWORDS)) {
    const score = words.filter((w) => lower.includes(w)).length;
    if (score > maxScore) {
      maxScore = score;
      bestCategory = cat as Category;
    }
  }

  const shouldDerive = DERIVACION_KEYWORDS.some((w) => lower.includes(w)) || bestCategory === "asesor";

  return { category: bestCategory, shouldDerive };
}
