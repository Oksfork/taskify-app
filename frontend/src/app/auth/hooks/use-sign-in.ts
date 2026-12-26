"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { HOME_PATH } from "@/app/auth/libs/access";

const INVALID_CREDENTIALS = "Correo o contraseña incorrectos";

export function useSignIn() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function signInWithPassword(email: string, password: string) {
    setPending(true);
    setError(null);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setPending(false);

    if (!result || result.error) {
      setError(INVALID_CREDENTIALS);
      return;
    }

    window.location.assign(HOME_PATH);
  }

  return { signInWithPassword, error, pending };
}
