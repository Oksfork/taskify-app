"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  createProject,
  findUserByEmail,
  type ProjectMember,
} from "@/app/projects/libs/create-project";

type CreateProjectDialogProps = {
  onClose: () => void;
};

export function CreateProjectDialog({ onClose }: CreateProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [lookingUp, setLookingUp] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  async function handleAddMember() {
    setLookingUp(true);
    setError(null);

    const result = await findUserByEmail(email);

    setLookingUp(false);

    if ("error" in result) {
      setError(result.error);
      return;
    }

    setMembers((current) =>
      current.some((member) => member.id === result.id) ? current : [...current, result],
    );
    setEmail("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const result = await createProject(
      name,
      members.map((member) => member.id),
    );

    setPending(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    onClose();
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-[min(100%-2rem,28rem)] rounded-lg border border-card bg-column p-0 text-ink backdrop:bg-canvas/80"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold text-ink">
            Nuevo proyecto
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-muted transition hover:text-ink"
          >
            Cerrar
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="project-name" className="text-sm font-medium text-muted">
            Nombre
          </label>
          <input
            id="project-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="h-11 rounded-lg border border-card bg-canvas px-3 text-sm text-ink outline-none focus:border-accent"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="member-email" className="text-sm font-medium text-muted">
            Participantes
          </label>
          <div className="flex gap-2">
            <input
              id="member-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="correo@equipo.com"
              className="h-11 min-w-0 flex-1 rounded-lg border border-card bg-canvas px-3 text-sm text-ink outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={handleAddMember}
              disabled={lookingUp || !email.trim()}
              className="h-11 rounded-lg border border-card px-3 text-sm font-medium text-ink transition hover:bg-card disabled:cursor-not-allowed disabled:text-muted"
            >
              {lookingUp ? "Buscando..." : "Agregar"}
            </button>
          </div>
          {members.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {members.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center justify-between gap-3 rounded-lg bg-canvas px-3 py-2"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">{member.name}</span>
                    <span className="block truncate text-xs text-muted">{member.email}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMembers((current) => current.filter((item) => item.id !== member.id))
                    }
                    className="text-sm text-muted transition hover:text-ink"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Tú quedas asignado al crear el proyecto.</p>
          )}
        </div>

        {error ? (
          <p role="alert" className="rounded-lg border border-accent bg-column px-3 py-2 text-sm text-ink">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="h-11 rounded-lg bg-accent text-sm font-semibold text-ink transition hover:bg-card disabled:cursor-not-allowed disabled:bg-card disabled:text-muted"
        >
          {pending ? "Creando..." : "Crear proyecto"}
        </button>
      </form>
    </dialog>,
    document.body,
  );
}
