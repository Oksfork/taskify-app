import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh w-full bg-canvas lg:grid-cols-2">
      <section className="flex flex-col justify-between bg-canvas bg-linear-to-b from-column to-canvas px-8 py-10 text-ink sm:px-12 lg:px-16 lg:py-14">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Taskify</p>
        <div className="max-w-md py-12 lg:py-0">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            El trabajo del equipo, en un solo tablero.
          </h1>
          <p className="mt-5 text-base leading-7 text-muted">
            Organiza proyectos, mueve tareas y mantén a cada persona en la misma página.
          </p>
        </div>
        <p className="text-sm text-muted">Self-hosted. Tus datos se quedan en tu servidor.</p>
      </section>

      <section className="flex items-center justify-center bg-column px-6 py-12 sm:px-10">
        <div className="w-full max-w-md rounded-2xl bg-card bg-linear-to-br from-card to-column p-8">{children}</div>
      </section>
    </div>
  );
}
