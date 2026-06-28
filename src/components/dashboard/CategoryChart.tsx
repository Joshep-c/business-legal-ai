import type { Category } from "@/types";

const LABELS: Record<Category, string> = {
  servicios: "Servicios",
  legal: "Legal",
  tramites: "Trámites",
  eventos: "Eventos",
  cotizar: "Cotizar",
  asesor: "Asesor",
};

const COLORS: Record<Category, string> = {
  servicios: "bg-blue-500",
  legal: "bg-emerald-500",
  tramites: "bg-purple-500",
  eventos: "bg-amber-500",
  cotizar: "bg-rose-500",
  asesor: "bg-cyan-500",
};

interface CategoryChartProps {
  data: Record<Category, number>;
}

export function CategoryChart({ data }: CategoryChartProps) {
  const max = Math.max(...Object.values(data), 1);
  const entries = Object.entries(data) as [Category, number][];

  return (
    <div className="space-y-3">
      {entries.map(([cat, count]) => (
        <div key={cat} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>{LABELS[cat]}</span>
            <span className="font-medium">{count}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${COLORS[cat]}`}
              style={{ width: `${(count / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
