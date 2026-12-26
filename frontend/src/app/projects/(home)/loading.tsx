import { ProjectListSkeleton } from "@/app/projects/components/project-list-skeleton";

export default function ProjectsLoading() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-accent">Inicio</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Tus proyectos</h1>
        <p className="text-sm leading-6 text-muted">Cargando los proyectos en los que participas.</p>
      </div>
      <ProjectListSkeleton />
    </main>
  );
}
