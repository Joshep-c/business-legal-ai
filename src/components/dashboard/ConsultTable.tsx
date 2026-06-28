"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { Consultation, Category } from "@/types";

const CATEGORY_LABELS: Record<Category, string> = {
  laboral: "Laboral",
  tributario: "Tributario",
  corporativo: "Corporativo",
  contratos: "Contratos",
  comercial: "Comercial",
  "propiedad-intelectual": "Prop. Intelectual",
};

interface ConsultTableProps {
  consultations: Consultation[];
  onDerivar: (id: string) => void;
}

export function ConsultTable({ consultations, onDerivar }: ConsultTableProps) {
  const [filter, setFilter] = useState<"todas" | Category>("todas");

  const filtered = filter === "todas" ? consultations : consultations.filter((c) => c.categoria === filter);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Button
          variant={filter === "todas" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("todas")}
        >
          Todas
        </Button>
        {(Object.entries(CATEGORY_LABELS) as [Category, string][]).map(([cat, label]) => (
          <Button
            key={cat}
            variant={filter === cat ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(cat)}
          >
            {label}
          </Button>
        ))}
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Usuario</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Acción</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="text-xs">{new Date(c.createdAt).toLocaleDateString("es-AR")}</TableCell>
              <TableCell>{c.usuario.nombre}</TableCell>
              <TableCell>{CATEGORY_LABELS[c.categoria]}</TableCell>
              <TableCell><StatusBadge estado={c.estado} /></TableCell>
              <TableCell>
                {c.estado === "pendiente" && (
                  <Button size="xs" onClick={() => onDerivar(c.id)}>Derivar</Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
