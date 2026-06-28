import type { Category } from "@/types";

const RESPONSES: Record<Category, string> = {
  laboral:
    "Gracias por consultarnos. En materia laboral, le recomendamos revisar la antigüedad del trabajador, el convenio colectivo aplicable y si existen acuerdos previos. Le sugerimos documentar todos los antecedentes y, si el caso lo requiere, asistir con un abogado laboral para evaluar las mejores opciones legales.",
  tributario:
    "Hemos recibido su consulta impositiva. Le recordamos que las obligaciones fiscales deben ser analizadas según su régimen tributario actual. Lo más recomendable es llevar una contabilidad ordenada y consultar con un contador público para optimizar su carga fiscal dentro del marco legal.",
  corporativo:
    "Su consulta sobre temas societarios es importante. Le sugerimos revisar el contrato social vigente y verificar las disposiciones de la IGJ. Para decisiones estructurales como fusiones, escisiones o cambios de gerencia, es fundamental contar con asesoramiento legal especializado.",
  contratos:
    "En cuanto a su consulta contractual, le recomendamos revisar las cláusulas específicas del contrato firmado. Toda modificación o rescisión debe realizarse por escrito y de mutuo acuerdo, salvo causa legal que justifique lo contrario. Guarde siempre copia de toda la documentación.",
  comercial:
    "Respecto a su inquietud comercial, le sugerimos evaluar el marco regulatorio de su actividad. La competencia leal y el cumplimiento de las normas de defensa del consumidor son pilares fundamentales. Si tiene conflictos con otra empresa, priorice siempre la negociación directa antes de escalar el conflicto.",
  "propiedad-intelectual":
    "Su consulta sobre propiedad intelectual requiere atención especial. Le recordamos que registrar su marca, patente o derecho de autor en el INPI es el primer paso para proteger sus activos intangibles. Ante cualquier infracción, documente todo y consulte con un especialista en PI.",
};

export function getMockResponse(categoria: Category): string {
  return RESPONSES[categoria] || RESPONSES.contratos;
}
