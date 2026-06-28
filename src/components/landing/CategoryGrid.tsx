import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CategoryConfig } from "@/types";

const CATEGORIES: CategoryConfig[] = [
  { id: "servicios", label: "Servicios", description: "Planes, precios y suscripciones", icon: "⚙️" },
  { id: "legal", label: "Legal", description: "Contratos, cobranza, laboral, tributario", icon: "⚖️" },
  { id: "tramites", label: "Trámites", description: "RUC, licencias, registro de marca", icon: "📋" },
  { id: "eventos", label: "Eventos", description: "Talleres, webinars, capacitaciones", icon: "📅" },
  { id: "cotizar", label: "Cotizar", description: "Solicita una cotización personalizada", icon: "💰" },
  { id: "asesor", label: "Asesor", description: "Habla con un asesor especializado", icon: "👤" },
];

export function CategoryGrid() {
  return (
    <section className="py-16">
      <h2 className="mb-8 text-2xl font-semibold text-center">¿Sobre qué necesitas consultar?</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <Link key={cat.id} href={`/chat?categoria=${cat.id}`}>
            <Card className="h-full cursor-pointer transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{cat.icon}</span>
                  {cat.label}
                  <Badge variant="outline" className="ml-auto">{cat.id}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
