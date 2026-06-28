export type Category =
  | "laboral"
  | "tributario"
  | "corporativo"
  | "contratos"
  | "comercial"
  | "propiedad-intelectual";

export type EstadoConsulta =
  | "pendiente"
  | "respondido"
  | "derivado"
  | "cerrado";

export interface Consultation {
  id: string;
  categoria: Category;
  consulta: string;
  respuesta: string;
  estado: EstadoConsulta;
  usuario: UserData;
  createdAt: string;
  updatedAt: string;
}

export interface UserData {
  nombre: string;
  empresa: string;
  contacto: string;
  tipo_usuario: "emprendedor" | "pyme" | "asesor" | "otro";
}

export interface ChatPayload {
  consulta: string;
  categoria?: Category;
  usuario: UserData;
}

export interface ChatResponse {
  consultaId: string;
  categoria: Category;
  respuesta: string;
  estado: EstadoConsulta;
  derivado: boolean;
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
