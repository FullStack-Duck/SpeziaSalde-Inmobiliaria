"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, whatsappHref } from "@/data/site";
import { Logo } from "@/components/layout/Logo";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 23l6.4-1.1A11 11 0 0 0 12 22a11 11 0 0 0 8.5-18.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.8.7.7-3.7-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.4 3.9c.6.2 1.1.2 1.5.1a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.2z" />
    </svg>
  );
}

function isCurrentPage(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header ref={header} className="sticky top-0 z-50 bg-navy text-white" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center gap-2 px-3 sm:gap-6 sm:px-6">
        <Logo />

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="principal"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(!open)}
          className="order-last grid size-11 shrink-0 place-items-center rounded-lg hover:bg-white/10 lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 5h18M3 12h18M3 19h18"} />
          </svg>
        </button>
        <nav id="principal" className={`absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] flex-col overflow-y-auto bg-navy px-5 pb-3 shadow-lg lg:static lg:ml-auto lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:p-0 lg:shadow-none ${open ? "flex" : "hidden"}`} aria-label="Principal">
          {navItems.map((item) => {
            const active = isCurrentPage(pathname, item.href);
            return (
              <Link
                key={item.href}
                onClick={() => setOpen(false)}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 lg:pt-0 lg:pb-1 text-[15px] font-medium text-white transition-colors hover:text-lime ${
                  active ? "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-lime" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          aria-label="Hablá por WhatsApp"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-lime p-3.5 sm:px-4 sm:py-2 text-sm font-semibold text-navy transition-colors hover:bg-[#c5d420] lg:ml-2"
        >
          <WhatsAppIcon />
          <span className="hidden min-[390px]:inline sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Hablá por WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
