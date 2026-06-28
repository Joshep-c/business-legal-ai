import type { Category } from "@/types";

export const RESPONSES: Record<Category, string> = {
  servicios:
    `En Business & Legal AI ofrecemos tres planes:\n- **Plan Básico** (S/199/mes): orientación general, asistente 24/7, hasta 50 consultas.\n- **Plan Pro** (S/499/mes): asesoría con especialistas, reportes, hasta 200 consultas.\n- **Plan Enterprise**: integración API, usuarios ilimitados, soporte dedicado (precio a cotizar).\n\n¿Te gustaría que te ayude a elegir el plan ideal para tu negocio?`,
  legal:
    `Gracias por tu consulta legal. Según nuestra base de conocimiento:\n- Revisa las cláusulas del contrato aplicables al caso.\n- Para cobranzas, el proceso inicia con carta notarial.\n- En materia laboral, el cese debe seguir el procedimiento del MINTRA.\n\nSi tu caso involucra una demanda, juicio o despido arbitrario, será derivado a un asesor legal especializado.`,
  tramites:
    `Estos son los trámites más frecuentes:\n- **RUC**: DNI + recibo + formulario 2119 en SUNAT.\n- **Licencia de funcionamiento**: formulario municipal + plano + memoria descriptiva.\n- **Registro de marca**: S/534 en INDECOPI (resolución 3-6 meses).\n- **Certificado de vigencia**: S/18 en SUNARP.\n\n¿Sobre cuál necesitas más detalles?`,
  eventos:
    `Próximos eventos:\n- **Taller de formalización empresarial** — julio 2026, virtual, gratuito para clientes Pro.\n- **Webinar gestión legal para pymes** — agosto 2026, con estudio Echecopar.\n- **Programa de mentoría empresarial** — inscripciones hasta julio 15.\n\nBeneficio Enterprise: 2 horas de asesoría legal gratuita por mes.`,
  cotizar:
    `Para una cotización personalizada necesitamos:\n1. Tamaño de tu empresa\n2. Número de usuarios\n3. Integraciones requeridas\n4. Presupuesto estimado\n\nOfrecemos demos martes y jueves 10am-12pm. Descuentos: 20% plan anual, 15% ONGs y entidades educativas.`,
  asesor:
    `Tu consulta será derivada a un asesor especializado.\n\n**Horario**: Lun-Vie 9am-6pm (GMT-5)\n**Canales**: WhatsApp +51 900 000 000 / contacto@businesslegalai.com\n**Respuesta**: 2 horas en horario hábil\n\nUn asesor se comunicará contigo en la brevedad.`,
};

export function getMockResponse(categoria: Category): string {
  return RESPONSES[categoria] || RESPONSES.servicios;
}
