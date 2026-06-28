import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Iniciar Sesión</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Accede al panel administrativo
          </p>
        </div>

        <Suspense fallback={<p className="text-sm text-muted-foreground text-center">Cargando...</p>}>
          <LoginForm />
        </Suspense>

        <p className="text-center text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            ← Volver al inicio
          </Link>
        </p>
      </div>
    </div>
  );
}
