import Link from "next/link";
import type { ProjectSummary } from "@/app/projects/libs/get-my-projects";

export function ProjectRow({ project }: { project: ProjectSummary }) {
  return (
    <li>
      <Link
        href={`/projects/${project.id}`}
        className="flex items-center justify-between gap-4 rounded-2xl border border-column bg-card bg-linear-to-br from-card to-column px-5 py-4 text-ink transition hover:border-accent hover:from-card hover:to-canvas focus-visible:border-accent focus-visible:outline-none"
      >
        <span className="min-w-0">
          <span className="block truncate text-base font-medium">{project.name}</span>
          <span className="mt-1 block text-sm text-muted">Abrir tablero</span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-lg text-accent">
          →
        </span>
      </Link>
    </li>
  );
}
