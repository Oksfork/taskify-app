import { ProjectRow } from "@/app/projects/components/project-row";
import type { ProjectSummary } from "@/app/projects/libs/get-my-projects";

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-column bg-column px-6 py-12 text-center">
        <p className="text-base font-medium text-ink">Aún no formas parte de ningún proyecto</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Cuando te agreguen a un proyecto, aparecerá en esta lista.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {projects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </ul>
  );
}
