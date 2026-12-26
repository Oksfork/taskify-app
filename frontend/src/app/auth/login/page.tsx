import type { Metadata } from "next";
import { SignInForm } from "@/app/auth/components/sign-in-form";

export const metadata: Metadata = {
  title: "Ingresar · Taskify",
  description: "Inicia sesión en Taskify",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold tracking-tight text-ink">Ingresar</h2>
        <p className="text-sm leading-6 text-muted">Usa el correo y la contraseña de tu cuenta.</p>
      </div>
      <SignInForm />
    </div>
  );
}
