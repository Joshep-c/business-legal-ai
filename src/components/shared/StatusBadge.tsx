import type { EstadoConsulta } from "@/types";
import { cn } from "@/lib/utils";

const variants: Record<EstadoConsulta, string> = {
  pendiente: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  respondido: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  derivado: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  cerrado: "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
};

const labels: Record<EstadoConsulta, string> = {
  pendiente: "Pendiente",
  respondido: "Respondido",
  derivado: "Derivado",
  cerrado: "Cerrado",
};

export function StatusBadge({ estado }: { estado: EstadoConsulta }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variants[estado]
      )}
    >
      {labels[estado]}
    </span>
  );
}
