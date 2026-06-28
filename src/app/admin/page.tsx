"use client";

import { useState, useEffect } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { ConsultTable } from "@/components/dashboard/ConsultTable";
import type { MetricsResponse } from "@/types";

export default function AdminPage() {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.ok ? res.json() : null)
      .then((data) => { if (data) setMetrics(data); })
      .finally(() => setLoading(false));
  }, []);

  const handleDerivar = async (id: string) => {
    const res = await fetch("/api/status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, estado: "derivado" }),
    });
    if (res.ok) {
      const data = await fetch("/api/metrics");
      if (data.ok) setMetrics(await data.json());
    }
  };

  if (loading) return <p className="text-muted-foreground">Cargando...</p>;
  if (!metrics) return <p className="text-destructive">Error al cargar métricas</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Panel de Administración</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Consultas" value={metrics.total} />
        <MetricCard title="Pendientes" value={metrics.byStatus.pendiente} />
        <MetricCard title="Derivadas" value={metrics.byStatus.derivado} />
        <MetricCard title="Respondidas" value={metrics.byStatus.respondido} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-lg font-semibold">Por Categoría</h2>
          <CategoryChart data={metrics.byCategory} />
        </div>
        <div>
          <h2 className="mb-4 text-lg font-semibold">Últimas Consultas</h2>
          <div className="space-y-2">
            {metrics.recent.map((c) => (
              <div key={c.id} className="rounded-lg border p-3 text-sm">
                <p className="font-medium">{c.usuario.nombre}</p>
                <p className="text-xs text-muted-foreground">{c.categoria} — {new Date(c.createdAt).toLocaleDateString("es-AR")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold">Todas las Consultas</h2>
        <ConsultTable consultations={metrics.consultations} onDerivar={handleDerivar} />
      </div>
    </div>
  );
}
