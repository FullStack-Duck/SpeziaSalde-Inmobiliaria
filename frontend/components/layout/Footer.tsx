import Link from "next/link";
import { contact, navItems } from "@/data/site";
import { Logo } from "@/components/layout/Logo";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M14.2 20v-6.2h2.1l.3-2.4h-2.4V9.8c0-.7.2-1.2 1.2-1.2h1.3V6.4c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.8H9.2v2.4h2.4V20h2.6z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contacto" className="bg-navy text-white">
      <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1fr]">
        <div>
          <Logo variant="footer" />
          <p className="mt-4 max-w-[220px] text-sm text-white/75">Tu próximo paso, con respaldo.</p>
        </div>

        <div>
          <p className="text-sm font-bold">Navegación</p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-lime">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold">Contacto</p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <a href={contact.phoneHref} className="hover:text-lime">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-lime">
                {contact.email}
              </a>
            </li>
            <li>{contact.city}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold">Seguinos</p>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/25 hover:border-lime hover:text-lime"
            >
              <InstagramIcon />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/25 hover:border-lime hover:text-lime"
            >
              <FacebookIcon />
            </a>
          </div>
          <p className="mt-8 max-w-[180px] text-xs leading-snug text-white/70">Diseño simple. Grandes oportunidades.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-white/55">© 2024 Spezia Salde. Todos los derechos reservados.</p>
          <Link
            href="/login"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white/80 transition-colors hover:border-lime hover:text-lime"
          >
            Panel de administración
          </Link>
        </div>
      </div>
    </footer>
  );
}
