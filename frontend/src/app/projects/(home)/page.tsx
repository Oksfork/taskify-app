import type { Metadata } from "next";
import { ProjectList } from "@/app/projects/components/project-list";
import { getMyProjects } from "@/app/projects/libs/get-my-projects";

export const metadata: Metadata = {
  title: "Proyectos · Taskify",
  description: "Proyectos en los que participas",
};

export default async function ProjectsPage() {
  const projects = await getMyProjects();
  const countLabel = projects.length === 1 ? "1 proyecto" : `${projects.length} proyectos`;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-accent">Inicio</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Tus proyectos</h1>
        <p className="text-sm leading-6 text-muted">
          {projects.length === 0
            ? "Aquí verás los proyectos en los que eres miembro."
            : `${countLabel} en los que participas.`}
        </p>
      </div>
      <ProjectList projects={projects} />
    </main>
  );
}
