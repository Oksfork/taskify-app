import { getApiBaseUrl } from "./api-url";

export type LoginUser = {
  id: number;
  email: string;
  name: string;
};

export type LoginResult = {
  accessToken: string;
  user: LoginUser;
};

export async function loginWithApi(email: string, password: string): Promise<LoginResult | null> {
  const response = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Login request failed");
  }

  const data = (await response.json()) as Partial<LoginResult>;

  if (!data.accessToken || !data.user?.id || !data.user.email || !data.user.name) {
    throw new Error("Login response is incomplete");
  }

  return {
    accessToken: data.accessToken,
    user: {
      id: data.user.id,
      email: data.user.email,
      name: data.user.name,
    },
  };
}
