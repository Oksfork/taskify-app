import Link from "next/link";
import { SidebarNav } from "@/app/components/sidebar-nav";
import { SidebarUserMenu } from "@/app/components/sidebar-user-menu";

type SidebarProps = {
  name: string;
  email: string;
};

export function Sidebar({ name, email }: SidebarProps) {
  return (
    <aside className="flex h-dvh w-64 shrink-0 flex-col border-r border-card bg-column bg-linear-to-b from-column to-canvas">
      <div className="px-5 pt-6 pb-5">
        <Link href="/projects" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-semibold text-on-accent">
            T
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-[0.2em] text-accent uppercase">Taskify</span>
            <span className="mt-0.5 block text-xs text-muted">Tablero del equipo</span>
          </span>
        </Link>
      </div>

      <SidebarNav />
      <SidebarUserMenu name={name} email={email} />
    </aside>
  );
}
