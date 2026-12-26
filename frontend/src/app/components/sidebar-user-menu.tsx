"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { logout } from "@/app/libs/logout";

type SidebarUserMenuProps = {
  name: string;
  email: string;
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "U";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function SidebarUserMenu({ name, email }: SidebarUserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative px-3 pb-4">
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute right-3 bottom-[calc(100%-0.25rem)] left-3 z-20 overflow-hidden rounded-xl border border-card bg-card bg-linear-to-br from-card to-column py-1"
        >
          <Link
            href="/users"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-3 py-2.5 text-sm text-ink transition hover:bg-linear-to-br hover:from-card hover:to-canvas"
          >
            Ver perfil
          </Link>
          <form action={logout}>
            <button
              type="submit"
              role="menuitem"
              className="block w-full px-3 py-2.5 text-left text-sm text-muted transition hover:bg-linear-to-br hover:from-card hover:to-canvas hover:text-ink"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-3 rounded-xl border border-card bg-canvas px-3 py-2.5 text-left transition hover:bg-linear-to-br hover:from-card hover:to-column"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-on-accent">
          {getInitials(name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-ink">{name}</span>
          <span className="block truncate text-xs text-muted">{email}</span>
        </span>
      </button>
    </div>
  );
}
