import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LOGIN_PATH } from "@/app/auth/libs/access";

export const metadata: Metadata = {
  title: "Perfil · Taskify",
  description: "Datos de tu cuenta",
};

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect(LOGIN_PATH);
  }

  const name = session.user.name?.trim() || "Usuario";
  const email = session.user.email?.trim() || "Sin correo";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-accent">Cuenta</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Tu perfil</h1>
        <p className="text-sm leading-6 text-muted">Estos son los datos de la sesión actual.</p>
      </div>

      <section className="rounded-2xl border border-column bg-card bg-linear-to-br from-card to-column px-6 py-6">
        <dl className="flex flex-col gap-5">
          <div>
            <dt className="text-sm text-muted">Nombre</dt>
            <dd className="mt-1 text-base font-medium text-ink">{name}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Correo</dt>
            <dd className="mt-1 text-base font-medium text-ink">{email}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
