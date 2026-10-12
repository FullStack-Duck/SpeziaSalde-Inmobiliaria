"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { propertyTypeOptions, type PropertyCurrency, type PropertyOperation } from "@/data/properties";
import { readSessionToken } from "@/lib/session";

const inputClass =
  "mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-[#b7c3d4]";

export type PropertyDraft = {
  operation: PropertyOperation;
  priceAmount: string;
  currency: PropertyCurrency;
  type: string;
  neighborhood: string;
  zone: string;
  bedrooms: string;
  bathrooms: string;
  areaM2: string;
  address: string;
  image: string;
  images: string[];
  imageAlt: string;
  description: string;
};

type GalleryItem = { kind: "saved"; path: string } | { kind: "new"; file: File; preview: string };

const maxPhotos = 8;

export const emptyPropertyDraft: PropertyDraft = {
  operation: "venta",
  priceAmount: "",
  currency: "USD",
  type: "Departamento",
  neighborhood: "",
  zone: "",
  bedrooms: "1",
  bathrooms: "1",
  areaM2: "",
  address: "",
  image: "",
  images: [],
  imageAlt: "",
  description: "",
};

export function PropertyForm({
  mode,
  slug,
  initial,
}: {
  mode: "create" | "edit";
  slug?: string;
  initial: PropertyDraft;
}) {
  const [draft, setDraft] = useState(initial);
  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const paths = initial.images.length > 0 ? initial.images : initial.image ? [initial.image] : [];
    return paths.map((path) => ({ kind: "saved", path }));
  });
  const galleryRef = useRef(gallery);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [savedSlug, setSavedSlug] = useState("");

  useEffect(() => {
    galleryRef.current = gallery;
  }, [gallery]);

  useEffect(() => {
    return () => {
      for (const item of galleryRef.current) {
        if (item.kind === "new") {
          URL.revokeObjectURL(item.preview);
        }
      }
    };
  }, []);

  function setField<Key extends keyof PropertyDraft>(key: Key, value: PropertyDraft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = readSessionToken();
    if (!token) {
      setError("Iniciá sesión para guardar.");
      return;
    }

    if (gallery.length > maxPhotos) {
      setError("Podés cargar hasta 8 fotos.");
      return;
    }

    setPending(true);
    setError("");
    try {
      const images: string[] = [];
      for (const item of gallery) {
        if (item.kind === "saved") {
          images.push(item.path);
          continue;
        }
        const body = new FormData();
        body.append("file", item.file);
        const uploaded = await fetch("/api/propiedades/imagen", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body,
        });
        const uploadedData = (await uploaded.json()) as { message?: string; image?: string };
        if (!uploaded.ok || !uploadedData.image) {
          setError(uploaded.status === 401 ? "La sesión venció. Volvé a iniciar sesión." : (uploadedData.message ?? "No pudimos guardar la foto."));
          return;
        }
        images.push(uploadedData.image);
      }

      const response = await fetch(mode === "create" ? "/api/propiedades" : `/api/propiedades/${slug}`, {
        method: mode === "create" ? "POST" : "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          operation: draft.operation,
          priceAmount: Number(draft.priceAmount),
          currency: draft.currency,
          type: draft.type,
          neighborhood: draft.neighborhood,
          zone: draft.zone,
          bedrooms: Number(draft.bedrooms),
          bathrooms: Number(draft.bathrooms),
          areaM2: Number(draft.areaM2),
          address: draft.address,
          image: images[0] ?? "",
          images,
          imageAlt: draft.imageAlt,
          description: draft.description,
        }),
      });
      const data = (await response.json()) as { message?: string; slug?: string };
      if (!response.ok || !data.slug) {
        setError(response.status === 401 ? "La sesión venció. Volvé a iniciar sesión." : (data.message ?? "No pudimos guardar la propiedad."));
        return;
      }
      setSavedSlug(data.slug);
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPending(false);
    }
  }

  if (savedSlug) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8" role="status">
        <h1 className="text-2xl font-extrabold text-ink">Propiedad guardada</h1>
        <p className="mt-2 text-sm text-slate-600">
          La ficha quedó en <span className="font-semibold text-ink">/propiedades/{savedSlug}</span>
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/propiedades/${savedSlug}`}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
          >
            Ver la ficha
          </Link>
          <Link
            href="/admin"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#d5dbe3] px-5 text-sm font-bold text-ink hover:bg-[#f7f9fb]"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  const types = propertyTypeOptions.includes(draft.type as (typeof propertyTypeOptions)[number])
    ? propertyTypeOptions
    : [draft.type, ...propertyTypeOptions];

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">ADMIN</p>
      <h1 className="mt-2 text-2xl font-extrabold text-ink">
        {mode === "create" ? "Nueva propiedad" : "Editar propiedad"}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {mode === "create"
          ? "La dirección pública se arma con el tipo y la calle."
          : `La dirección pública sigue siendo /propiedades/${slug}.`}
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-slate-500">
          Operación
          <select
            value={draft.operation}
            onChange={(event) => setField("operation", event.target.value as PropertyOperation)}
            className={inputClass}
          >
            <option value="venta">Venta</option>
            <option value="alquiler">Alquiler</option>
          </select>
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Tipo
          <select value={draft.type} onChange={(event) => setField("type", event.target.value)} className={inputClass}>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Moneda
          <select
            value={draft.currency}
            onChange={(event) => setField("currency", event.target.value as PropertyCurrency)}
            className={inputClass}
          >
            <option value="USD">USD</option>
            <option value="ARS">ARS</option>
          </select>
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Precio
          <input
            required
            inputMode="numeric"
            value={draft.priceAmount}
            onChange={(event) => setField("priceAmount", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Barrio
          <input
            required
            value={draft.neighborhood}
            onChange={(event) => setField("neighborhood", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Zona para filtros
          <input
            value={draft.zone}
            placeholder="Si queda vacío, usamos el barrio"
            onChange={(event) => setField("zone", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500 sm:col-span-2">
          Dirección
          <input
            required
            value={draft.address}
            onChange={(event) => setField("address", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Dormitorios
          <input
            required
            inputMode="numeric"
            value={draft.bedrooms}
            onChange={(event) => setField("bedrooms", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Baños
          <input
            required
            inputMode="numeric"
            value={draft.bathrooms}
            onChange={(event) => setField("bathrooms", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Metros
          <input
            required
            inputMode="numeric"
            value={draft.areaM2}
            onChange={(event) => setField("areaM2", event.target.value)}
            className={inputClass}
          />
        </label>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-500">
            Fotos
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={(event) => {
                const selected = Array.from(event.target.files ?? []);
                event.target.value = "";
                if (selected.length === 0) {
                  return;
                }
                setGallery((current) => {
                  const room = maxPhotos - current.length;
                  if (room <= 0) {
                    return current;
                  }
                  const next = selected.slice(0, room).map((file) => ({
                    kind: "new" as const,
                    file,
                    preview: URL.createObjectURL(file),
                  }));
                  return [...current, ...next];
                });
                if (gallery.length + selected.length > maxPhotos) {
                  setError("Podés cargar hasta 8 fotos.");
                }
              }}
              className={`${inputClass} py-2 file:mr-3 file:rounded-md file:border-0 file:bg-[#eef3f8] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-navy`}
            />
          </label>
          <span className="mt-1 block text-[11px] text-slate-400">
            JPG, PNG o WebP, hasta 5 MB. La primera foto es la que se ve en el listado. Máximo 8.
            {gallery.length === 0 ? " Si no elegís ninguna, usamos una imagen de muestra." : ""}
          </span>
          {gallery.length > 0 ? (
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {gallery.map((item, index) => (
                <li key={item.kind === "saved" ? item.path : item.preview} className="overflow-hidden rounded-lg border border-[#e1e6ee]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.kind === "saved" ? item.path : item.preview}
                    alt=""
                    className="h-24 w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 px-2 py-1.5">
                    <span className="text-[11px] font-semibold text-slate-500">{index === 0 ? "Portada" : `Foto ${index + 1}`}</span>
                    <span className="flex gap-2">
                      {index > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setGallery((current) => {
                              const next = [...current];
                              const [chosen] = next.splice(index, 1);
                              next.unshift(chosen);
                              return next;
                            })
                          }
                          className="text-[11px] font-semibold text-accent hover:underline"
                        >
                          Portada
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() =>
                          setGallery((current) => {
                            const removed = current[index];
                            if (removed?.kind === "new") {
                              URL.revokeObjectURL(removed.preview);
                            }
                            return current.filter((_, itemIndex) => itemIndex !== index);
                          })
                        }
                        className="text-[11px] font-semibold text-red-700 hover:underline"
                      >
                        Quitar
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <label className="block text-xs font-medium text-slate-500 sm:col-span-2">
          Descripción
          <textarea
            rows={4}
            value={draft.description}
            placeholder="Si queda vacía, la armamos con los datos de la ficha."
            onChange={(event) => setField("description", event.target.value)}
            className={`${inputClass} h-auto py-3`}
          />
        </label>
      </div>

      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420] disabled:opacity-60"
        >
          {pending ? "Guardando..." : "Guardar"}
        </button>
        <Link
          href="/admin"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-[#d5dbe3] px-5 text-sm font-bold text-ink hover:bg-[#f7f9fb]"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
