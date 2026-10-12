"use client";

import { useState, type FormEvent } from "react";
import { contactReasons } from "@/data/site";

const inputClass =
  "mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-[#b7c3d4]";

export function ContactForm() {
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
          source: "contacto",
          fullName: form.get("nombre"),
          email: form.get("email"),
          phone: form.get("telefono"),
          topic: form.get("motivo"),
          message: form.get("mensaje"),
        }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) {
        setError(data?.message ?? "No pudimos enviar el mensaje.");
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
    <div id="mensaje" className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">CONTACTO</p>
      <h2 className="mt-2 text-2xl font-extrabold uppercase text-ink sm:text-3xl">Envianos un mensaje</h2>
      <p className="mt-2 text-sm text-slate-500">Completá el formulario y te responderemos a la brevedad.</p>

      {sent ? (
        <p className="mt-6 text-sm leading-relaxed text-slate-600" role="status">
          Recibimos tu mensaje. Te vamos a responder a la brevedad.
        </p>
      ) : (
        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-500">
              Nombre y apellido *
              <input name="nombre" required autoComplete="name" className={inputClass} />
            </label>
            <label className="block text-xs font-medium text-slate-500">
              Email *
              <input name="email" type="email" required autoComplete="email" className={inputClass} />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-slate-500">
              Teléfono *
              <input name="telefono" type="tel" required autoComplete="tel" className={inputClass} />
            </label>
            <label className="block text-xs font-medium text-slate-500">
              Motivo de consulta *
              <select name="motivo" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Elegí una opción
                </option>
                {contactReasons.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-xs font-medium text-slate-500">
            Mensaje *
            <textarea
              name="mensaje"
              required
              rows={5}
              placeholder="Contanos en qué podemos ayudarte..."
              className={`${inputClass} h-auto resize-y py-3`}
            />
          </label>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-lime text-sm font-bold text-navy hover:bg-[#c5d420] disabled:opacity-60"
          >
            {pending ? "Enviando..." : "Enviar mensaje"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="text-xs leading-relaxed text-slate-400">
            Al enviar este formulario aceptás que nos contactemos para responder tu consulta.
          </p>
        </form>
      )}
    </div>
  );
}
