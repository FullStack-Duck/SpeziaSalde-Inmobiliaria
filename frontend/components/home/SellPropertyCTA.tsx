import Image from "next/image";

export function SellPropertyCTA({
  description = "Nosotros te ayudamos a que llegue a las personas correctas.",
  href = "/contacto",
}: {
  description?: string;
  href?: string;
}) {
  return (
    <section id="publicar" className="relative overflow-hidden bg-lime">
      <div className="relative mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-5 py-8 sm:px-6 lg:flex-row lg:items-center lg:py-7 lg:pr-64">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-navy shadow-sm">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.2V20h10v-9.8" />
            </svg>
          </span>
          <div>
            <h2 className="text-2xl font-extrabold text-navy sm:text-[1.7rem]">¿Querés vender tu propiedad?</h2>
            <p className="mt-1 text-sm text-navy/80 sm:text-base">{description}</p>
          </div>
        </div>

        <a
          href={href}
          className="inline-flex h-12 w-fit items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0c1c34] lg:ml-auto"
        >
          Quiero vender mi propiedad →
        </a>
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[240px] lg:block">
        <Image
          src="/images/keys.jpg"
          alt=""
          fill
          sizes="240px"
          className="object-cover object-[30%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-lime via-lime/70 to-lime/10" />
      </div>
    </section>
  );
}
