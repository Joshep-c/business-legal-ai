import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { CategoryGrid } from "@/components/landing/CategoryGrid";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <Hero />
      <CategoryGrid />
      <section className="mt-16 mb-12 flex flex-col items-center gap-4">
        <div className="border rounded-xl p-8 max-w-md w-full text-center shadow-sm">
          <h2 className="text-lg font-semibold mb-2">Panel Administrativo</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Revisa las consultas recibidas, métricas por categoría
            y gestiona el estado de atención desde el dashboard.
          </p>
          <Link href="/admin">
            <Button variant="outline" className="w-full">
              Ir al Dashboard →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
