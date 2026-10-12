"use client";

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

  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center gap-6 px-5 sm:px-6">
        <Logo />

        <nav className="ml-auto hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navItems.map((item) => {
            const active = isCurrentPage(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative pb-1 text-[15px] font-medium text-white transition-colors hover:text-lime ${
                  active ? "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-lime" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-[#c5d420] lg:ml-2"
        >
          <WhatsAppIcon />
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Hablá por WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
