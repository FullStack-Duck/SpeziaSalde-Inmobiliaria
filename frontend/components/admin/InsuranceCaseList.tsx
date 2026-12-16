"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { subscribe } from "./SessionNotice";
import { readSessionToken } from "@/lib/session";

type InsuranceFile = {
  slot: string;
  name: string;
};

type InsuranceCase = {
  id: number;
  kind: "auto" | "moto" | "siniestro";
  fullName: string;
  email: string;
  phone: string;
  postalCode: string | null;
  locality: string | null;
  paymentMethod: "tarjeta" | "cbu" | "cuponera" | null;
  occurredAt: string | null;
  street: string | null;
  narrative: string | null;
  thirdPhone: string | null;
  files: InsuranceFile[];
  createdAt: string;
};

const kindLabel = {
  auto: "Cotización de auto",
  moto: "Cotización de moto",
  siniestro: "Denuncia de siniestro",
} as const;

const paymentLabel = {
  tarjeta: "Tarjeta",
  cbu: "CBU",
  cuponera: "Cuponera",
} as const;

const slotLabel: Record<string, string> = {
  "dni-frente": "DNI frente",
  "dni-dorso": "DNI dorso",
  "verde-frente": "Tarjeta verde frente",
  "verde-dorso": "Tarjeta verde dorso",
  vehiculo: "Vehículo",
  danos: "Daños",
  "documentos-frente": "Documentos de frente",
  "documentos-dorso": "Documentos del dorso",
  "tercero-dni-frente": "Tercero, DNI frente",
  "tercero-dni-dorso": "Tercero, DNI dorso",
  "tercero-verde-frente": "Tercero, verde frente",
  "tercero-verde-dorso": "Tercero, verde dorso",
  "tercero-carnet-frente": "Tercero, carnet frente",
  "tercero-carnet-dorso": "Tercero, carnet dorso",
  "tercero-seguro": "Tercero, seguro",
  "tercero-danos": "Tercero, daños",
};

export function InsuranceCaseList() {
  const [cases, setCases] = useState<InsuranceCase[] | null>(null);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState<number | null>(null);

  const hasSession = useSyncExternalStore(subscribe, () => !!readSessionToken(), () => false);

  useEffect(() => {
    const token = readSessionToken();
    if (!token) {
      // SessionNotice provides the sign-in link above the lists.
      return;
    }

    fetch("/api/seguros", { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        const data = (await response.json()) as InsuranceCase[] | { message?: string };
        if (!response.ok || !Array.isArray(data)) {
          setError("message" in data && data.message ? data.message : "No pudimos cargar las fichas.");
          setCases([]);
          return;
        }
        setCases(data);
      })
      .catch(() => {
        setError("No pudimos hablar con el servidor.");
        setCases([]);
      });
  }, [hasSession]);

  async function openFile(name: string) {
    const token = readSessionToken();
    if (!token) {
      setError("Iniciá sesión para ver las fotos.");
      return;
    }
    const response = await fetch(`/api/seguros/archivos/${name}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
      setError("No pudimos abrir la foto.");
      return;
    }
    const url = URL.createObjectURL(await response.blob());
    window.open(url, "_blank", "noopener");
  }

  async function remove(item: InsuranceCase) {
    const token = readSessionToken();
    if (!token) {
      setError("Iniciá sesión para eliminar.");
      return;
    }
    if (!window.confirm(`¿Eliminar la ficha de ${item.fullName}?`)) {
      return;
    }
    setPendingId(item.id);
    setError("");
    try {
      const response = await fetch(`/api/seguros/${item.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(data?.message ?? "No pudimos eliminar la ficha.");
        return;
      }
      setCases((current) => current?.filter((entry) => entry.id !== item.id) ?? []);
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPendingId(null);
    }
  }

  if (!hasSession) return null;

  return (
    <div className="mt-6 rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
      <h2 className="text-2xl font-extrabold text-ink">Fichas de seguro</h2>
      <p className="mt-2 text-sm text-slate-500">Quedan acá para revisarlas y cotizarlas después.</p>
      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      {cases === null ? <p className="mt-4 text-sm text-slate-500">Cargando fichas...</p> : null}
      {cases?.length === 0 && !error ? <p className="mt-4 text-sm text-slate-500">Todavía no hay fichas.</p> : null}
      {cases && cases.length > 0 ? (
        <ul className="mt-4 divide-y divide-[#e7edf3]">
          {cases.map((item) => (
            <li key={item.id} className="py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {item.fullName} · {kindLabel[item.kind]}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.email} · {item.phone} · {item.createdAt.slice(0, 16).replace("T", " ")}
                  </p>
                  {item.kind === "siniestro" ? (
                    <p className="mt-2 text-sm text-slate-600">
                      {item.occurredAt?.replace("T", " ")} · {item.street}
                      <span className="mt-1 block">{item.narrative}</span>
                      <span className="mt-1 block">Tercero: {item.thirdPhone}</span>
                    </p>
                  ) : (
                    <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                      CP {item.postalCode} · {item.locality}
                      {item.paymentMethod ? ` · ${paymentLabel[item.paymentMethod]}` : ""}
                      {item.narrative ? <span className="mt-1 block">{item.narrative}</span> : null}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => remove(item)}
                  disabled={pendingId === item.id}
                  className="text-sm font-semibold text-red-700 hover:underline disabled:opacity-60"
                >
                  {pendingId === item.id ? "Eliminando..." : "Eliminar"}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.files.map((file) => {
                  const group = item.files.filter((entry) => entry.slot === file.slot);
                  const position = group.indexOf(file) + 1;
                  return (
                    <button
                      key={file.name}
                      type="button"
                      onClick={() => openFile(file.name)}
                      className="rounded-md bg-[#eef3f8] px-2 py-1 text-xs font-semibold text-navy hover:underline"
                    >
                      {slotLabel[file.slot] ?? file.slot}
                      {group.length > 1 ? ` ${position}` : ""}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
