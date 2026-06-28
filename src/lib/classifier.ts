import type { Category } from "@/types";

const KEYWORDS: Record<Category, string[]> = {
  laboral: ["despido", "indemnizaci", "renuncia", "sueldo", "salario", "empleado", "trabajador", "horas extra", "vacaciones", "aguinaldo", "licencia", "sindicato", "convenio colectivo", "recibo de sueldo"],
  tributario: ["iva", "ganancias", "monotributo", "impuesto", "afip", "deduc", "factura", "ingresos brutos", "ariba", "constancia", "categoría", "recaudación"],
  corporativo: ["sas", "srl", "sociedad", "accionista", "gerente", "asamblea", "balance", "estatuto", "igj", "constituir", "liquidar", "fusion", "directorio"],
  contratos: ["contrato", "cláusula", "incumplimiento", "rescisión", "alquiler", "arrendamiento", "comodato", "servicio", "proveedor", "penalidad", "multa", "fuerza mayor"],
  comercial: ["marca", "competencia", "publicidad", "consumidor", "defensa del consumidor", "garantía", "precio", "proveedor", "comercial", "franquicia"],
  "propiedad-intelectual": ["patente", "copyright", "derecho de autor", "propiedad intelectual", "secreto comercial", "confidencialidad", "licencia de uso", "marca registrada", "inpi", "plagio", "infracción"],
};

const DERIVACION_KEYWORDS = [
  "demanda", "juicio", "abogado", "litigio", "tribunal", "juzgado", "sentencia", "reclamo judicial",
  "carta documento", "acciones legales", "denuncia", "querella", "excedió", "perdió",
];

export function classify(text: string): { categoria: Category; derivado: boolean } {
  const lower = text.toLowerCase();

  let bestCategory: Category = "contratos";
  let maxScore = 0;

  for (const [cat, words] of Object.entries(KEYWORDS)) {
    const score = words.filter((w) => lower.includes(w)).length;
    if (score > maxScore) {
      maxScore = score;
      bestCategory = cat as Category;
    }
  }

  const derivado = DERIVACION_KEYWORDS.some((w) => lower.includes(w));

  return { categoria: bestCategory, derivado };
}
