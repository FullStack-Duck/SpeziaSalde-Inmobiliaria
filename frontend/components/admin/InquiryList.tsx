"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { subscribe } from "./SessionNotice";
import { readSessionToken } from "@/lib/session";

type Inquiry = {
  id: number;
  source: "contacto" | "seguro";
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
};

export function InquiryList() {
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState<number | null>(null);

  async function remove(inquiry: Inquiry) {
    const token = readSessionToken();
    if (!token) {
      setError("Iniciá sesión para eliminar.");
      return;
    }
    if (!window.confirm(`¿Eliminar la consulta de ${inquiry.fullName}?`)) {
      return;
    }

    setPendingId(inquiry.id);
    setError("");
    try {
      const response = await fetch(`/api/consultas/${inquiry.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(data?.message ?? "No pudimos eliminar la consulta.");
        return;
      }
      setInquiries((current) => current?.filter((item) => item.id !== inquiry.id) ?? []);
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPendingId(null);
    }
  }

  const hasSession = useSyncExternalStore(subscribe, () => !!readSessionToken(), () => false);

  useEffect(() => {
    const token = readSessionToken();
    if (!token) {
      // SessionNotice provides the sign-in link above the lists.
      return;
    }

    fetch("/api/consultas", { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        const data = (await response.json()) as Inquiry[] | { message?: string };
        if (!response.ok || !Array.isArray(data)) {
          setError("message" in data && data.message ? data.message : "No pudimos cargar las consultas.");
          setInquiries([]);
          return;
        }
        setInquiries(data);
      })
      .catch(() => {
        setError("No pudimos hablar con el servidor.");
        setInquiries([]);
      });
  }, [hasSession]);

  if (!hasSession) return null;

  return (
    <div className="mt-6 rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
      <h2 className="text-2xl font-extrabold text-ink">Consultas</h2>
      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      {inquiries === null ? <p className="mt-4 text-sm text-slate-500">Cargando consultas...</p> : null}
      {inquiries?.length === 0 && !error ? <p className="mt-4 text-sm text-slate-500">Todavía no hay consultas.</p> : null}
      {inquiries && inquiries.length > 0 ? (
        <ul className="mt-4 divide-y divide-[#e7edf3]">
          {inquiries.map((inquiry) => (
            <li key={inquiry.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {inquiry.fullName} · {inquiry.source === "seguro" ? "Seguro" : "Contacto"} · {inquiry.topic}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {inquiry.email} · {inquiry.phone} · {inquiry.createdAt.slice(0, 16).replace("T", " ")}
                </p>
                <p className="mt-2 text-sm text-slate-600">{inquiry.message}</p>
              </div>
              <button
                type="button"
                onClick={() => remove(inquiry)}
                disabled={pendingId === inquiry.id}
                className="text-sm font-semibold text-red-700 hover:underline disabled:opacity-60"
              >
                {pendingId === inquiry.id ? "Eliminando..." : "Eliminar"}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
