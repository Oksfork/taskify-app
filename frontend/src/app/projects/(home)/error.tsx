"use client";

import { ProjectsShell } from "@/app/projects/components/projects-shell";

export default function ProjectsError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <ProjectsShell>
      <main className="mx-auto flex w-full max-w-3xl flex-col px-6 py-6">
        <div role="alert" className="rounded-lg border border-accent bg-column px-5 py-6 text-ink">
          <h2 className="text-lg font-semibold tracking-tight">No se pudieron cargar los proyectos</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Revisa la conexión e inténtalo de nuevo.</p>
          <button
            type="button"
            onClick={() => retry()}
            className="mt-5 h-10 rounded-lg bg-accent px-4 text-sm font-semibold text-ink"
          >
            Reintentar
          </button>
        </div>
      </main>
    </ProjectsShell>
  );
}
