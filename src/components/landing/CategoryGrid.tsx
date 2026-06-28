import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Category, CategoryConfig } from "@/types";

const CATEGORIES: CategoryConfig[] = [
  { id: "laboral", label: "Laboral", description: "Despidos, indemnizaciones, convenios colectivos", icon: "⚖️" },
  { id: "tributario", label: "Tributario", description: "IVA, Ganancias, Monotributo, AFIP", icon: "💰" },
  { id: "corporativo", label: "Corporativo", description: "SAS, SRL, sociedades, IGJ", icon: "🏢" },
  { id: "contratos", label: "Contratos", description: "Alquileres, incumplimientos, rescisión", icon: "📝" },
  { id: "comercial", label: "Comercial", description: "Marcas, competencia, consumidor", icon: "🏷️" },
  { id: "propiedad-intelectual", label: "Propiedad Intelectual", description: "Patentes, copyright, marcas", icon: "©️" },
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
