import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LOGIN_PATH } from "@/app/auth/libs/access";
import { getApiBaseUrl } from "@/app/auth/libs/api-url";

export type ProjectSummary = {
  id: number;
  name: string;
};

function isProjectSummary(value: unknown): value is ProjectSummary {
  if (!value || typeof value !== "object") {
    return false;
  }

  const project = value as Record<string, unknown>;
  return typeof project.id === "number" && typeof project.name === "string";
}

export async function getMyProjects(): Promise<ProjectSummary[]> {
  const session = await auth();

  if (!session?.accessToken) {
    redirect(LOGIN_PATH);
  }

  const response = await fetch(`${getApiBaseUrl()}/api/projects/my-projects`, {
    headers: {
      Authorization: `Bearer ${session.accessToken}`,
    },
    cache: "no-store",
  });

  if (response.status === 401) {
    redirect(LOGIN_PATH);
  }

  if (!response.ok) {
    throw new Error("No se pudieron cargar los proyectos");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isProjectSummary)) {
    throw new Error("La respuesta de proyectos es inválida");
  }

  return data;
}
