"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readSessionToken } from "@/lib/session";

export function SessionNotice() {
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    setMissing(readSessionToken() === "");
  }, []);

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
