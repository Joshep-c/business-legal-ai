import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Asistente Legal & de Negocios
        <span className="text-primary"> con IA</span>
      </h1>
      <p className="max-w-lg text-lg text-muted-foreground">
        Consulta sobre temas laborales, tributarios, corporativos, contractuales,
        comerciales y de propiedad intelectual. Obtén respuestas rápidas basadas
        en la legislación argentina.
      </p>
      <div className="flex gap-4">
        <Link href="/chat">
          <Button size="lg">Consultar ahora</Button>
        </Link>
        <Link href="/admin">
          <Button variant="outline" size="lg">Dashboard</Button>
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-8 text-center">
        <div>
          <p className="text-2xl font-bold">6</p>
          <p className="text-sm text-muted-foreground">Categorías legales</p>
        </div>
        <div>
          <p className="text-2xl font-bold">100+</p>
          <p className="text-sm text-muted-foreground">Consultas respondidas</p>
        </div>
        <div>
          <p className="text-2xl font-bold">IA</p>
          <p className="text-sm text-muted-foreground">Respuestas inteligentes</p>
        </div>
      </div>
    </section>
  );
}
