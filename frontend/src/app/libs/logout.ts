"use server";

import { signOut } from "@/auth";
import { LOGIN_PATH } from "@/app/auth/libs/access";

export async function logout() {
  await signOut({ redirectTo: LOGIN_PATH });
}
