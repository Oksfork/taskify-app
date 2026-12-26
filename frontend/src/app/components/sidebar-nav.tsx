"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [{ href: "/projects", label: "Proyectos" }] as const;

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="flex flex-1 flex-col gap-1 px-3">
      <p className="px-3 pb-2 text-xs font-medium tracking-[0.16em] text-muted uppercase">Menú</p>
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-xl bg-card bg-linear-to-br from-card to-column px-3 py-2.5 text-sm font-medium text-ink"
                : "rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-linear-to-br hover:from-card hover:to-column hover:text-ink"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
