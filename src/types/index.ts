export type Category =
  | "servicios"
  | "legal"
  | "tramites"
  | "eventos"
  | "cotizar"
  | "asesor";

export type EstadoConsulta =
  | "nuevo"
  | "respondido"
  | "derivado";

export interface Consultation {
  id: string;
  nombre: string;
  empresa: string;
  contacto: string;
  tipo_usuario: string;
  categoria: Category;
  consulta: string;
  respuesta: string;
  estado: EstadoConsulta;
  createdAt: string;
  updatedAt: string;
}

export interface ChatPayload {
  nombre: string;
  empresa: string;
  contacto: string;
  tipo_usuario: string;
  categoria: Category;
  consulta: string;
}

export interface ChatResponse {
  id: string;
  categoria: Category;
  respuesta: string;
  estado: EstadoConsulta;
}

export interface MetricsResponse {
  total: number;
  byCategory: Record<Category, number>;
  byStatus: Record<EstadoConsulta, number>;
  consultations: Consultation[];
  recent: Consultation[];
}

export interface CategoryConfig {
  id: Category;
  label: string;
  description: string;
  icon: string;
}
