import type { Category } from "@/types";

export const CONTEXT: Record<Category, string> = {
  servicios: `
CATÁLOGO DE SERVICIOS:
- Plan Básico: orientación general, acceso al asistente 24/7, hasta 50 consultas/mes. S/ 199/mes.
- Plan Pro: asesoría mensual con especialistas, reportes, hasta 200 consultas/mes. S/ 499/mes.
- Plan Enterprise: integración API, usuarios ilimitados, soporte dedicado. Precio a cotizar.
Todos los planes incluyen dashboard administrativo y clasificación automática de consultas.
`,
  legal: `
BASE DE CONOCIMIENTO LEGAL:
- Contratos: verificar cláusulas de incumplimiento, plazos, penalidades y jurisdicción.
- Cobranza: proceso inicia con carta notarial, luego proceso ejecutivo si deuda > S/1,000.
- Laboral: cese debe seguir procedimiento del MINTRA; liquidación incluye CTS + vacaciones + gratificación proporcional.
- Tributario: SUNAT puede fiscalizar hasta 4 años atrás; infracciones tienen gradualidad.
- Casos que SIEMPRE derivan a abogado: demandas, juicios, despidos arbitrarios, embargos, denuncias penales.
`,
  tramites: `
GUÍA DE TRÁMITES FRECUENTES:
- RUC persona natural: DNI + recibo de servicios + formulario 2119 en SUNAT o sunat.gob.pe
- Licencia de funcionamiento: formulario municipal + plano de ubicación + memoria descriptiva + pago de tasa
- Registro de marca: formulario + logo JPG + pago S/534 en INDECOPI (resolución 3-6 meses)
- Certificado de vigencia: S/18 en Registros Públicos, disponible en sunarp.gob.pe
- RUC empresa: escritura pública + DNI representante + formulario 2054
`,
  eventos: `
AGENDA Y BENEFICIOS:
- Taller formalización empresarial: julio 2026, virtual, gratuito para clientes Pro
- Webinar gestión legal para pymes: agosto 2026, con estudio Echecopar
- Convenio con Cámara de Comercio de Arequipa: descuentos en certificaciones
- Programa de mentoría empresarial: inscripciones abiertas hasta julio 15
- Beneficio clientes Enterprise: 2 horas de asesoría legal gratuita por mes
`,
  cotizar: `
PROCESO DE COTIZACIÓN:
- Tiempo de respuesta: menos de 24 horas hábiles
- Info necesaria: tamaño de empresa, número de usuarios, integraciones, presupuesto
- Demos: martes y jueves 10am-12pm o bajo coordinación
- Descuentos: 20% plan anual, 15% para ONGs y entidades educativas
- Proceso: demo → propuesta personalizada → piloto 30 días → contrato
`,
  asesor: `
PROTOCOLO DE DERIVACIÓN:
- Horario: Lunes a Viernes 9am-6pm (GMT-5)
- Canales: WhatsApp +51 900 000 000 / contacto@businesslegalai.com
- Respuesta garantizada: 2 horas en horario hábil
- Urgencias legales: derivación inmediata a abogado de guardia
- El asesor recibirá el historial completo de la conversación
`,
};
