import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col border-r bg-muted/30 p-4">
        <Link href="/admin" className="mb-8 text-lg font-semibold">Dashboard</Link>
        <nav className="flex flex-col gap-2 text-sm">
          <Link href="/admin" className="rounded-md px-3 py-2 hover:bg-muted">Resumen</Link>
          <Link href="/" className="rounded-md px-3 py-2 text-muted-foreground hover:bg-muted">Volver al inicio</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
