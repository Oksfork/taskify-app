"use server";

import { revalidatePath } from "next/cache";
import { apiRequest, getSessionUserId } from "@/app/libs/api-request";

export type ProjectMember = {
  id: number;
  name: string;
  email: string;
};

export type CreateProjectResult = {
  error?: string;
};

function isProjectMember(value: unknown): value is ProjectMember {
  if (!value || typeof value !== "object") {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "number" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}

export async function findUserByEmail(email: string): Promise<ProjectMember | { error: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    return { error: "Escribe un correo" };
  }

  const response = await apiRequest(`/api/users/email/${encodeURIComponent(normalizedEmail)}`);

  if (response.status === 404 || !response.ok) {
    return { error: "No hay un usuario con ese correo" };
  }

  const data: unknown = await response.json();

  if (!isProjectMember(data)) {
    return { error: "No se pudo leer el usuario" };
  }

  return data;
}

export async function createProject(
  name: string,
  memberIds: number[],
): Promise<CreateProjectResult> {
  const projectName = name.trim();

  if (!projectName) {
    return { error: "El nombre es obligatorio" };
  }

  const currentUserId = await getSessionUserId();
  const createResponse = await apiRequest("/api/projects", {
    method: "POST",
    body: JSON.stringify({ name: projectName }),
  });

  if (!createResponse.ok) {
    return { error: "No se pudo crear el proyecto" };
  }

  const created: unknown = await createResponse.json();
  const projectId =
    created && typeof created === "object" && typeof (created as { id?: unknown }).id === "number"
      ? (created as { id: number }).id
      : null;

  if (!projectId) {
    return { error: "La respuesta de creación es inválida" };
  }

  const uniqueMemberIds = [...new Set([currentUserId, ...memberIds])];
  const membershipResults = await Promise.all(
    uniqueMemberIds.map((userId) =>
      apiRequest("/api/memberships", {
        method: "POST",
        body: JSON.stringify({ project_id: projectId, user_id: userId }),
      }),
    ),
  );

  if (membershipResults.some((response) => !response.ok)) {
    return { error: "El proyecto se creó, pero no se pudieron asignar todos los participantes" };
  }

  revalidatePath("/projects");
  return {};
}
