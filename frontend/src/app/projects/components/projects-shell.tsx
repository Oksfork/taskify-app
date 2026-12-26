"use client";

import { ReactNode, useState } from "react";
import { CreateProjectDialog } from "@/app/projects/components/create-project-dialog";

export function ProjectsShell({ children }: { children: ReactNode }) {
  const [creating, setCreating] = useState(false);

  return (
    <>
      <header className="flex h-14 items-center justify-between bg-accent px-6 text-ink">
        <h1 className="text-lg font-semibold tracking-tight">Proyectos</h1>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-canvas px-3 text-sm font-semibold text-ink"
        >
          <span aria-hidden="true">+</span>
          Crear
        </button>
      </header>
      {children}
      {creating ? <CreateProjectDialog onClose={() => setCreating(false)} /> : null}
    </>
  );
}
