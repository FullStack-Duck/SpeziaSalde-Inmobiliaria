"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readSessionToken } from "@/lib/session";

export function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}

export function SessionNotice() {
  const missing = useSyncExternalStore(subscribe, () => !readSessionToken(), () => false);

  if (!missing) {
    return null;
  }

  return (
    <p className="mb-4 rounded-xl bg-white px-4 py-3 text-sm text-slate-600 shadow-[0_10px_28px_rgba(16,36,64,0.06)]">
      Para guardar cambios,{" "}
      <Link href="/login" className="font-semibold text-accent hover:underline">
        iniciá sesión
      </Link>
      .
    </p>
  );
}
