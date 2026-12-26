import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-canvas px-6 py-16">
      <main className="flex w-full max-w-3xl flex-col gap-8 rounded-2xl bg-card bg-linear-to-br from-card to-column p-10">
        <Image
          className="h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-ink">Taskify</h1>
          <p className="max-w-md text-base leading-7 text-muted">
            El tablero ya tiene sesión. Esta pantalla queda como inicio hasta armar el listado de proyectos.
          </p>
        </div>
      </main>
    </div>
  );
}
