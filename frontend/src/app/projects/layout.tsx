import type { ReactNode } from "react";
import Link from "next/link";
import { SignOutButton } from "@/app/projects/components/sign-out-button";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <header className="border-b border-column bg-canvas bg-linear-to-b from-column to-canvas">
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-6">
          <Link href="/projects" className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Taskify
          </Link>
          <SignOutButton />
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
