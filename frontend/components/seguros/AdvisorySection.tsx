"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { insuranceTypes } from "@/data/seguros";

const notes = [
  { label: "Sin costo", icon: "doc" },
  { label: "Respuesta rápida", icon: "clock" },
  { label: "Asesoramiento profesional", icon: "chat" },
] as const;

export function AdvisorySection() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "seguro",
          fullName: form.get("nombre"),
          email: form.get("email"),
          phone: form.get("telefono"),
          topic: form.get("tipo"),
          message: "",
        }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) {
        setError(data?.message ?? "No pudimos enviar la consulta.");
        return;
      }
      setSent(true);
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="asesoramiento" className="bg-navy text-white">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-8 px-5 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_380px] lg:py-14">
        <div className="grid items-center gap-6 sm:grid-cols-[180px_minmax(0,1fr)]">
          <div className="relative hidden h-40 overflow-hidden rounded-2xl sm:block">
            <Image src="/images/seguros/asesoria.jpg" alt="" fill sizes="180px" className="object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/70">ASESORAMIENTO PERSONALIZADO</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl">
              Te ayudamos a elegir el seguro ideal
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              Completá el formulario y un asesor se va a contactar para ofrecerte la mejor opción según tus necesidades.
            </p>
            <ul className="mt-5 flex flex-wrap gap-4 text-sm text-white/85">
              {notes.map((note) => (
                <li key={note.label} className="inline-flex items-center gap-2">
                  <NoteIcon name={note.icon} />
                  {note.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
          <h3 className="text-lg font-bold">Solicitá asesoramiento</h3>
          {sent ? (
            <p className="mt-4 text-sm leading-relaxed text-slate-600" role="status">
              Recibimos tu consulta. Un asesor se va a comunicar con vos.
            </p>
          ) : (
            <form className="mt-4 space-y-3" onSubmit={onSubmit}>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Nombre y apellido" name="nombre" autoComplete="name" />
                <Field label="Email" name="email" type="email" autoComplete="email" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Teléfono" name="telefono" type="tel" autoComplete="tel" />
                <label className="block text-xs font-medium text-slate-500">
                  Tipo de seguro
                  <select
                    name="tipo"
                    required
                    defaultValue=""
                    className="mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm text-ink"
                  >
                    <option value="" disabled>
                      Elegí una opción
                    </option>
                    {insuranceTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {error ? <p className="text-sm text-red-700">{error}</p> : null}
              <button
                type="submit"
                disabled={pending}
                className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-lime text-sm font-bold text-navy hover:bg-[#c5d420] disabled:opacity-60"
              >
                {pending ? "Enviando..." : "Quiero que me contacten →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <label className="block text-xs font-medium text-slate-500">
      {label}
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] px-3 text-sm text-ink outline-none focus:border-navy"
      />
    </label>
  );
}

function NoteIcon({ name }: { name: "doc" | "clock" | "chat" }) {
  if (name === "clock") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path strokeLinecap="round" d="M12 8v4.5l3 2" />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 16.5 4.5 20l3.8-1.2A8.5 8.5 0 1 0 6 16.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" d="M7 4.5h7l4 4V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z" />
      <path strokeLinecap="round" d="M14 4.5V9h4" />
    </svg>
  );
}
