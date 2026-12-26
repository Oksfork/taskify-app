import type { Metadata } from "next";
import { ProjectList } from "@/app/projects/components/project-list";
import { ProjectsShell } from "@/app/projects/components/projects-shell";
import { getMyProjects } from "@/app/projects/libs/get-my-projects";

export const metadata: Metadata = {
  title: "Proyectos · Taskify",
  description: "Proyectos en los que participas",
};

export default async function ProjectsPage() {
  const projects = await getMyProjects();

  return (
    <ProjectsShell>
      <main className="mx-auto flex w-full max-w-3xl flex-col px-6 py-6">
        <ProjectList projects={projects} />
      </main>
    </ProjectsShell>
  );
}
