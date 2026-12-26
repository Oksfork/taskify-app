import { apiRequest } from "@/app/libs/api-request";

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
  const response = await apiRequest("/api/projects/my-projects");

  if (!response.ok) {
    throw new Error("No se pudieron cargar los proyectos");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isProjectSummary)) {
    throw new Error("La respuesta de proyectos es inválida");
  }

  return data;
}
