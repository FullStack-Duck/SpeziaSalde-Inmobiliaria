"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const notes = [
  { label: "Sin costo", icon: "doc" },
  { label: "Respuesta rápida", icon: "clock" },
  { label: "Asesoramiento profesional", icon: "chat" },
] as const;

const simpleTypes = ["Hogar", "Comercio", "Vida"] as const;
const inputClass =
  "mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm text-ink outline-none focus:border-navy";

type Picked = { key: string; file: File; preview: string };
type Files = Record<string, Picked[]>;

const claimDocs = [
  ["documentos-frente", "Los 3 documentos, de frente"],
  ["documentos-dorso", "Los 3 documentos, del dorso"],
] as const;

export function AdvisorySection() {
  const [kind, setKind] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [files, setFiles] = useState<Files>({});
  const detailed = kind === "auto" || kind === "moto" || kind === "siniestro";

  function chooseKind(next: string) {
    setKind(next);
    setError("");
    setFiles((current) => {
      Object.values(current)
        .flat()
        .forEach((item) => URL.revokeObjectURL(item.preview));
      return {};
    });
  }

  function addFiles(slot: string, selected: File[], multiple: boolean) {
    setFiles((current) => {
      const previous = current[slot] ?? [];
      const room = multiple ? 8 - previous.length : 1;
      if (room <= 0) {
        return current;
      }
      const next = selected.slice(0, room).map((file) => ({
        key: `${slot}-${file.name}-${file.lastModified}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
      }));
      if (!multiple) {
        previous.forEach((item) => URL.revokeObjectURL(item.preview));
        return { ...current, [slot]: next };
      }
      return { ...current, [slot]: [...previous, ...next] };
    });
  }

  function removeFile(slot: string, key: string) {
    setFiles((current) => {
      const removed = current[slot]?.find((item) => item.key === key);
      if (removed) {
        URL.revokeObjectURL(removed.preview);
      }
      return { ...current, [slot]: (current[slot] ?? []).filter((item) => item.key !== key) };
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      if (!detailed) {
        const response = await fetch("/api/consultas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "seguro",
            fullName: form.get("nombre"),
            email: form.get("email"),
            phone: form.get("telefono"),
            topic: kind,
            message: String(form.get("datos") ?? ""),
          }),
        });
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        if (!response.ok) {
          setError(data?.message ?? "No pudimos enviar la ficha.");
          return;
        }
        setSent(true);
        return;
      }

      const slots = Object.entries(files);
      const uploaded: { slot: string; name: string }[] = [];
      for (const [slot, items] of slots) {
        for (const item of items) {
          const body = new FormData();
          body.set("archivo", item.file);
          const response = await fetch("/api/seguros/archivos", { method: "POST", body });
          const data = (await response.json().catch(() => null)) as { message?: string; name?: string } | null;
          if (!response.ok || !data?.name) {
            setError(data?.message ?? "No pudimos guardar una foto.");
            return;
          }
          uploaded.push({ slot, name: data.name });
        }
      }

      const response = await fetch("/api/seguros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          fullName: form.get("nombre"),
          email: form.get("email"),
          phone: form.get("telefono"),
          postalCode: form.get("codigoPostal"),
          locality: form.get("localidad"),
          paymentMethod: form.get("medioPago"),
          occurredAt: form.get("fecha"),
          street: form.get("calle"),
          narrative: form.get("relato") || form.get("datos"),
          thirdPhone: form.get("telefonoTercero"),
          files: uploaded,
        }),
      });
      const data = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) {
        setError(data?.message ?? "No pudimos enviar la ficha.");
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
      <div className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-6 lg:py-14">
        <div className={detailed ? "grid gap-8" : "grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_380px]"}>
          <div className="grid items-center gap-6 sm:grid-cols-[180px_minmax(0,1fr)]">
            <div className="relative hidden h-40 overflow-hidden rounded-2xl sm:block">
              <Image src="/images/seguros/asesoria.jpg" alt="" fill sizes="180px" className="object-cover" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-white/70">ASESORAMIENTO PERSONALIZADO</p>
              <h2 className="mt-3 text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl">
                Enviá tu ficha y te cotizamos
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Completá los datos y las fotos. La ficha queda guardada para revisarla y armarte la cotización. Te respondemos cuando esté lista.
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

          <div className="rounded-2xl bg-white p-5 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:p-6">
            <h3 className="text-lg font-bold">Ficha para cotizar</h3>
            {sent ? (
              <p className="mt-4 text-sm leading-relaxed text-slate-600" role="status">
                {kind === "siniestro"
                  ? "Recibimos la denuncia. La vamos a revisar y te contactamos."
                  : "Recibimos tu ficha. La vamos a revisar y te contactamos con la cotización."}
              </p>
            ) : (
              <form className="mt-4 space-y-4" onSubmit={onSubmit}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Nombre y apellido" name="nombre" autoComplete="name" placeholder="Juan Pérez" />
                  <Field label="Email" name="email" type="email" autoComplete="email" placeholder="juan@email.com" />
                  <Field label="Teléfono" name="telefono" type="tel" autoComplete="tel" placeholder="351 000 0000" />
                  <label className="block text-xs font-medium text-slate-500">
                    Qué necesitás
                    <select
                      required
                      value={kind}
                      onChange={(event) => chooseKind(event.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Elegí una opción
                      </option>
                      <option value="auto">Cotizar un auto</option>
                      <option value="moto">Cotizar una moto</option>
                      <option value="siniestro">Denunciar un siniestro</option>
                      {simpleTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {(simpleTypes as readonly string[]).includes(kind) ? <DetailsField /> : null}
                {kind === "auto" || kind === "moto" ? (
                  <VehicleFields kind={kind} files={files} onAdd={addFiles} onRemove={removeFile} />
                ) : null}
                {kind === "siniestro" ? <ClaimFields files={files} onAdd={addFiles} onRemove={removeFile} /> : null}

                {error ? <p className="text-sm text-red-700">{error}</p> : null}
                <button
                  type="submit"
                  disabled={pending || kind === ""}
                  className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-lime text-sm font-bold text-navy hover:bg-[#c5d420] disabled:opacity-60"
                >
                  {pending ? "Enviando..." : "Enviar ficha"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailsField() {
  return (
    <label className="block text-xs font-medium text-slate-500">
      Información
      <textarea
        name="datos"
        required
        rows={5}
        placeholder="Contanos qué querés cubrir, el domicilio y cualquier dato para cotizar."
        className="mt-1 w-full rounded-lg border border-[#e1e6ee] px-3 py-3 text-sm text-ink outline-none focus:border-navy"
      />
    </label>
  );
}

function VehicleFields({
  kind,
  files,
  onAdd,
  onRemove,
}: {
  kind: "auto" | "moto";
  files: Files;
  onAdd: (slot: string, selected: File[], multiple: boolean) => void;
  onRemove: (slot: string, key: string) => void;
}) {
  return (
    <div className="space-y-4">
      <DocPair
        title="DNI, ambos lados"
        front={["dni-frente", "Frente"]}
        back={["dni-dorso", "Dorso"]}
        files={files}
        onAdd={onAdd}
        onRemove={onRemove}
      />
      <DocPair
        title="Tarjeta verde, ambos lados"
        front={["verde-frente", "Frente"]}
        back={["verde-dorso", "Dorso"]}
        files={files}
        onAdd={onAdd}
        onRemove={onRemove}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Código postal" name="codigoPostal" autoComplete="postal-code" placeholder="Código postal" />
        <Field label="Barrio / Localidad" name="localidad" autoComplete="address-level2" placeholder="Barrio / Localidad" />
      </div>
      <label className="block text-xs font-medium text-slate-500">
        Medio de pago (tarjeta, CBU, cuponera)
        <select name="medioPago" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Tarjeta, CBU o cuponera
          </option>
          <option value="tarjeta">Tarjeta</option>
          <option value="cbu">CBU</option>
          <option value="cuponera">Cuponera</option>
        </select>
      </label>
      <PhotoField
        label={kind === "auto" ? "Fotos del auto" : "Fotos de la moto"}
        hint={
          kind === "auto"
            ? "JPG, PNG o WebP, hasta 5 MB. Podés cargar hasta 8 fotos del auto."
            : "JPG, PNG o WebP, hasta 5 MB. Podés cargar hasta 8 fotos de la moto."
        }
        items={files.vehiculo ?? []}
        multiple
        onAdd={(selected) => onAdd("vehiculo", selected, true)}
        onRemove={(key) => onRemove("vehiculo", key)}
      />
    </div>
  );
}

function ClaimFields({
  files,
  onAdd,
  onRemove,
}: {
  files: Files;
  onAdd: (slot: string, selected: File[], multiple: boolean) => void;
  onRemove: (slot: string, key: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Fecha y hora" name="fecha" type="datetime-local" autoComplete="off" />
        <Field label="Calle y altura" name="calle" autoComplete="street-address" placeholder="Calle y altura" />
      </div>
      <label className="block text-xs font-medium text-slate-500">
        Relato de lo sucedido
        <textarea
          name="relato"
          required
          rows={5}
          placeholder="Relato de lo sucedido"
          className="mt-1 w-full rounded-lg border border-[#e1e6ee] px-3 py-3 text-sm text-ink outline-none focus:border-navy"
        />
      </label>
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-ink">Tuyo</legend>
        <PhotoField
          label="Fotos de cómo quedó el auto"
          hint="En al menos una debe verse la patente junto con los daños."
          items={files.danos ?? []}
          multiple
          onAdd={(selected) => onAdd("danos", selected, true)}
          onRemove={(key) => onRemove("danos", key)}
        />
        <p className="text-xs text-slate-500">
          2 fotos donde se vean el carnet de conducir, el DNI y la tarjeta verde. En una, los 3 de frente. En la otra, los 3 del dorso.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {claimDocs.map(([slot, label]) => (
            <PhotoField
              key={slot}
              label={label}
              items={files[slot] ?? []}
              multiple={false}
              onAdd={(selected) => onAdd(slot, selected, false)}
              onRemove={(key) => onRemove(slot, key)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-ink">Tercero</legend>
        <DocPair
          title="DNI, ambos lados"
          front={["tercero-dni-frente", "Frente"]}
          back={["tercero-dni-dorso", "Dorso"]}
          files={files}
          onAdd={onAdd}
          onRemove={onRemove}
        />
        <DocPair
          title="Tarjeta verde, ambos lados"
          front={["tercero-verde-frente", "Frente"]}
          back={["tercero-verde-dorso", "Dorso"]}
          files={files}
          onAdd={onAdd}
          onRemove={onRemove}
        />
        <DocPair
          title="Carnet de conducir, ambos lados"
          front={["tercero-carnet-frente", "Frente"]}
          back={["tercero-carnet-dorso", "Dorso"]}
          files={files}
          onAdd={onAdd}
          onRemove={onRemove}
        />
        <PhotoField
          label="Seguro"
          items={files["tercero-seguro"] ?? []}
          multiple={false}
          onAdd={(selected) => onAdd("tercero-seguro", selected, false)}
          onRemove={(key) => onRemove("tercero-seguro", key)}
        />
        <PhotoField
          label="Fotos de los daños"
          items={files["tercero-danos"] ?? []}
          multiple
          onAdd={(selected) => onAdd("tercero-danos", selected, true)}
          onRemove={(key) => onRemove("tercero-danos", key)}
        />
        <Field label="Teléfono" name="telefonoTercero" type="tel" autoComplete="off" placeholder="Teléfono del tercero" />
      </fieldset>
    </div>
  );
}

function DocPair({
  title,
  front,
  back,
  files,
  onAdd,
  onRemove,
}: {
  title: string;
  front: readonly [string, string];
  back: readonly [string, string];
  files: Files;
  onAdd: (slot: string, selected: File[], multiple: boolean) => void;
  onRemove: (slot: string, key: string) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-ink">{title}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {[front, back].map(([slot, label]) => (
          <PhotoField
            key={slot}
            label={label}
            items={files[slot] ?? []}
            multiple={false}
            onAdd={(selected) => onAdd(slot, selected, false)}
            onRemove={(key) => onRemove(slot, key)}
          />
        ))}
      </div>
    </fieldset>
  );
}

function PhotoField({
  label,
  hint,
  items,
  multiple,
  onAdd,
  onRemove,
}: {
  label: string;
  hint?: string;
  items: Picked[];
  multiple: boolean;
  onAdd: (files: File[]) => void;
  onRemove: (key: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500">
        {label}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={multiple}
          onChange={(event) => {
            const selected = Array.from(event.target.files ?? []);
            event.target.value = "";
            if (selected.length > 0) {
              onAdd(selected);
            }
          }}
          className={`${inputClass} py-2 file:mr-3 file:rounded-md file:border-0 file:bg-[#eef3f8] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-navy`}
        />
      </label>
      {hint ? <p className="mt-1 text-[11px] text-slate-400">{hint}</p> : null}
      {items.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item.key} className="w-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.preview} alt="" className="h-16 w-20 rounded-md object-cover" />
              <button type="button" onClick={() => onRemove(item.key)} className="mt-1 text-[11px] font-semibold text-red-700">
                Quitar
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-xs font-medium text-slate-500">
      {label}
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={inputClass}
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
