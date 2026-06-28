import type { Category } from "@/types";

const LABELS: Record<Category, string> = {
  laboral: "Laboral",
  tributario: "Tributario",
  corporativo: "Corporativo",
  contratos: "Contratos",
  comercial: "Comercial",
  "propiedad-intelectual": "Prop. Intelectual",
};

const COLORS: Record<Category, string> = {
  laboral: "bg-blue-500",
  tributario: "bg-emerald-500",
  corporativo: "bg-purple-500",
  contratos: "bg-amber-500",
  comercial: "bg-rose-500",
  "propiedad-intelectual": "bg-cyan-500",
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
