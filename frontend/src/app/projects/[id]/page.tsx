import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Proyecto · Taskify",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <Link href="/projects" className="text-sm font-medium text-muted transition hover:text-ink">
        ← Volver a proyectos
      </Link>
      <div className="rounded-2xl border border-column bg-card bg-linear-to-br from-card to-column px-6 py-8">
        <p className="text-sm font-medium text-accent">Proyecto {id}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Tablero</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          El tablero de este proyecto se mostrará aquí.
        </p>
      </div>
    </main>
  );
}
