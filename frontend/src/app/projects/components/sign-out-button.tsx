import { logout } from "@/app/projects/libs/logout";

export function SignOutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="h-10 rounded-xl border border-card bg-column px-4 text-sm font-medium text-muted transition hover:bg-linear-to-br hover:from-card hover:to-column hover:text-ink"
      >
        Salir
      </button>
    </form>
  );
}
