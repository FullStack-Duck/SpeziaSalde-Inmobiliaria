import { contact, whatsappHref } from "@/data/site";

const channels = [
  {
    title: "WhatsApp",
    description: "Escribinos y te respondemos rápidamente.",
    action: "Hablá por WhatsApp",
    href: whatsappHref,
    external: true,
    tone: "bg-[#25D366] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
        <path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 23l6.4-1.1A11 11 0 0 0 12 22a11 11 0 0 0 8.5-18.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.8.7.7-3.7-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.4 3.9c.6.2 1.1.2 1.5.1a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.2z" />
      </svg>
    ),
  },
  {
    title: "Llamanos",
    description: "Consultas, asesoramiento y coordinación de visitas.",
    action: contact.phone,
    href: contact.phoneHref,
    external: false,
    tone: "bg-[#1d6fb5] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 4.5h3l1.2 3-1.8 1.1a12 12 0 0 0 5 5l1.1-1.8 3 1.2v3A1.5 1.5 0 0 1 17 17.5 13.5 13.5 0 0 1 6.5 6 1.5 1.5 0 0 1 7 4.5z" />
      </svg>
    ),
  },
  {
    title: "Email",
    description: "También podés escribirnos por correo electrónico.",
    action: contact.email,
    href: `mailto:${contact.email}`,
    external: false,
    tone: "bg-[#1d6fb5] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="6" width="16" height="12" rx="1.5" />
        <path strokeLinecap="round" d="m5 7 7 6 7-6" />
      </svg>
    ),
  },
];

export function ContactChannels() {
  return (
    <section className="bg-[#f6f8fb] pb-14">
      <div className="mx-auto grid w-full max-w-[1180px] gap-4 px-5 sm:px-6 md:grid-cols-3">
        {channels.map((channel) => (
          <article key={channel.title} className="rounded-2xl bg-white px-5 py-5 shadow-[0_8px_24px_rgba(16,36,64,0.05)]">
            <div className="flex items-start gap-3">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${channel.tone}`}>{channel.icon}</span>
              <div>
                <h3 className="text-base font-bold text-ink">{channel.title}</h3>
                <p className="mt-1 text-sm leading-snug text-slate-500">{channel.description}</p>
              </div>
            </div>
            <a
              href={channel.href}
              {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-[#f3f5f8] px-4 text-sm font-semibold text-ink hover:bg-[#e7ebf1]"
            >
              {channel.action}
              {channel.title === "WhatsApp" ? <span className="ml-2" aria-hidden="true">→</span> : null}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
