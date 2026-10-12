import Image from "next/image";
import { contact } from "@/data/site";

const details = [
  {
    title: "Dirección",
    lines: [contact.street, contact.city],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="1.8" />
      </svg>
    ),
  },
  {
    title: "Horario de atención",
    lines: [contact.hours, contact.hoursRange],
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path strokeLinecap="round" d="M12 8v4.5l3 1.5" />
      </svg>
    ),
  },
  {
    title: "Teléfono",
    lines: [contact.phone],
    href: contact.phoneHref,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 4.5h3l1.2 3-1.8 1.1a12 12 0 0 0 5 5l1.1-1.8 3 1.2v3A1.5 1.5 0 0 1 17 17.5 13.5 13.5 0 0 1 6.5 6 1.5 1.5 0 0 1 7 4.5z" />
      </svg>
    ),
  },
  {
    title: "Email",
    lines: [contact.email],
    href: `mailto:${contact.email}`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="4" y="6" width="16" height="12" rx="1.5" />
        <path strokeLinecap="round" d="m5 7 7 6 7-6" />
      </svg>
    ),
  },
];

export function OfficeCard() {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">NUESTRAS OFICINAS</p>
      <h2 className="mt-2 text-2xl font-extrabold uppercase text-ink sm:text-3xl">Visitanos en Córdoba</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        Te esperamos en nuestra oficina para brindarte una atención personalizada. Coordiná tu visita o escribinos por WhatsApp.
      </p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {details.map((item) => (
          <li key={item.title} className="flex gap-3">
            <span className="mt-0.5 text-[#1d6fb5]">{item.icon}</span>
            <span>
              <span className="block text-sm font-bold text-ink">{item.title}</span>
              {item.href ? (
                <a href={item.href} className="mt-0.5 block text-sm text-slate-600 hover:text-navy">
                  {item.lines[0]}
                </a>
              ) : (
                item.lines.map((line) => (
                  <span key={line} className="mt-0.5 block text-sm text-slate-600">
                    {line}
                  </span>
                ))
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className="relative mt-6 h-56 overflow-hidden rounded-2xl border border-[#e6ebf2] sm:h-64">
        <Image
          src="/images/contacto/mapa.jpg"
          alt="Mapa de Nueva Córdoba con la oficina de Spezia Salde"
          fill
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover object-[48%_32%]"
        />
        <p className="absolute bottom-2 right-2 rounded bg-white/90 px-1.5 py-0.5 text-[10px] text-slate-500">
          © OpenStreetMap
        </p>
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2">
          <div className="rounded-lg bg-white px-3 py-2 text-center shadow-[0_8px_20px_rgba(16,36,64,0.18)]">
            <p className="text-xs font-bold text-ink">Spezia Salde</p>
            <p className="text-[11px] text-slate-500">{contact.street}</p>
          </div>
          <span className="mx-auto mt-1 block h-3 w-3 rotate-45 bg-[#1d6fb5]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
