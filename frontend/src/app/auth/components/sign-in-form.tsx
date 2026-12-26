"use client";

import { FormEvent, useState } from "react";
import { useSignIn } from "@/app/auth/hooks/use-sign-in";

export function SignInForm() {
  const { signInWithPassword, error, pending } = useSignIn();
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    await signInWithPassword(email, password);
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="flex w-full flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-muted">
          Correo
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="admin@example.com"
          className="h-12 rounded-xl border border-column bg-canvas px-4 text-sm text-ink outline-none transition focus:border-accent"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-muted">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            className="h-12 w-full rounded-xl border border-column bg-canvas px-4 pr-20 text-sm text-ink outline-none transition focus:border-accent"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute inset-y-0 right-3 text-sm font-medium text-muted transition hover:text-ink"
          >
            {showPassword ? "Ocultar" : "Mostrar"}
          </button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="rounded-xl border border-accent bg-column px-4 py-3 text-sm text-ink">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 h-12 rounded-xl bg-accent bg-linear-to-b from-accent to-card text-sm font-semibold text-on-accent transition hover:bg-linear-to-b hover:from-accent hover:to-column disabled:cursor-not-allowed disabled:bg-column disabled:bg-none disabled:text-muted"
      >
        {pending ? "Ingresando..." : "Ingresar"}
      </button>
    </form>
  );
}
