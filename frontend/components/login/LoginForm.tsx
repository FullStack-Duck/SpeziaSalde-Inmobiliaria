"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { sessionTokenKey } from "@/lib/session";

const inputClass =
  "mt-1 h-11 w-full rounded-lg border border-[#e1e6ee] bg-white px-3 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-[#b7c3d4]";

type Session = {
  email: string;
  name: string;
};

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem(sessionTokenKey);
    if (!token) {
      return;
    }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        if (!response.ok) {
          return;
        }
        const me = (await response.json()) as { email?: string; name?: string };
        setSession({ email: me.email ?? "", name: me.name ?? "" });
      })
      .catch(() => undefined);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setSession(null);

    try {
      const loginResponse = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const login = (await loginResponse.json()) as { message?: string; token?: string; email?: string; name?: string };
      if (!loginResponse.ok || !login.token) {
        setError(login.message ?? "No pudimos iniciar sesión.");
        return;
      }

      sessionStorage.setItem(sessionTokenKey, login.token);
      const meResponse = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${login.token}` },
      });
      const me = (await meResponse.json()) as { message?: string; email?: string; name?: string };
      if (!meResponse.ok) {
        setError(me.message ?? "El login respondió, pero la sesión no se pudo leer.");
        return;
      }

      setSession({ email: me.email ?? login.email ?? "", name: me.name ?? login.name ?? "" });
      setPassword("");
    } catch {
      setError("No pudimos hablar con el servidor.");
    } finally {
      setPending(false);
    }
  }

  function logout() {
    sessionStorage.removeItem(sessionTokenKey);
    setSession(null);
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
      <h1 className="text-2xl font-extrabold text-ink">Iniciar sesión</h1>

      {session ? (
        <div className="mt-6" role="status">
          <p className="text-sm text-slate-600">
            Sesión activa: <span className="font-semibold text-ink">{session.name}</span> ({session.email})
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Link
              href="/admin"
              className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
            >
              Cargar una propiedad
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-lg border border-[#d5dbe3] px-5 text-sm font-bold text-ink hover:bg-[#f7f9fb]"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      ) : (
        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          <label className="block text-xs font-medium text-slate-500">
            Email
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-xs font-medium text-slate-500">
            Contraseña
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </label>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-lime text-sm font-bold text-navy hover:bg-[#c5d420] disabled:opacity-60"
          >
            {pending ? "Entrando..." : "Entrar"}
          </button>
        </form>
      )}
    </div>
  );
}
