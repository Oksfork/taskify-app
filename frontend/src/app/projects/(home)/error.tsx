"use client";

export default function ProjectsError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <div
        role="alert"
        className="rounded-2xl border border-accent bg-column px-6 py-8 text-ink"
      >
        <h1 className="text-2xl font-semibold tracking-tight">No se pudieron cargar los proyectos</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Revisa la conexión e inténtalo de nuevo.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 h-11 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent transition hover:bg-linear-to-br hover:from-accent hover:to-column hover:text-ink"
        >
          Reintentar
        </button>
      </div>
    </main>
  );
}
