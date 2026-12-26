import { ProjectListSkeleton } from "@/app/projects/components/project-list-skeleton";
import { ProjectsShell } from "@/app/projects/components/projects-shell";

export default function ProjectsLoading() {
  return (
    <ProjectsShell>
      <main className="mx-auto flex w-full max-w-3xl flex-col px-6 py-6">
        <ProjectListSkeleton />
      </main>
    </ProjectsShell>
  );
}
