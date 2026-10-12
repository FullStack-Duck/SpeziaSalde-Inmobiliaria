"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Property } from "@/data/properties";
import { readSessionToken } from "@/lib/session";

export function PropertyAdminList({ properties }: { properties: Property[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pendingSlug, setPendingSlug] = useState("");

  async function remove(property: Property) {
    const token = readSessionToken();
    if (!token) {
      setError("Iniciá sesión para eliminar.");
      return;
    }
    if (!window.confirm(`¿Eliminar ${property.type} en ${property.address}?`)) {
      return;
    }

    setPendingSlug(property.id);
    setError("");
    try {
      const response = await fetch(`/api/propiedades/${property.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(data?.message ?? "No pudimos eliminar la propiedad.");
        return;
      }
      router.refresh();
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPendingSlug("");
    }
  }

  return (
    <>
      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      <ul className="mt-6 divide-y divide-[#e7edf3]">
        {properties.map((property) => (
          <li key={property.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">
                {property.type} · {property.neighborhood}
              </p>
              <p className="text-sm text-slate-500">
                {property.address} · {property.price}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/propiedades/${property.id}/editar`} className="text-sm font-semibold text-accent hover:underline">
                Editar
              </Link>
              <button
                type="button"
                onClick={() => remove(property)}
                disabled={pendingSlug === property.id}
                className="text-sm font-semibold text-red-700 hover:underline disabled:opacity-60"
              >
                {pendingSlug === property.id ? "Eliminando..." : "Eliminar"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
