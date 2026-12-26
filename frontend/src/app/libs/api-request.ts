import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LOGIN_PATH } from "@/app/auth/libs/access";
import { getApiBaseUrl } from "@/app/auth/libs/api-url";

export async function apiRequest(path: string, init: RequestInit = {}) {
  const session = await auth();

  if (!session?.accessToken) {
    redirect(LOGIN_PATH);
  }

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${session.accessToken}`);

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (response.status === 401) {
    redirect(LOGIN_PATH);
  }

  return response;
}

export async function getSessionUserId() {
  const session = await auth();
  const userId = Number(session?.user?.id);

  if (!session?.accessToken || !Number.isInteger(userId)) {
    redirect(LOGIN_PATH);
  }

  return userId;
}
