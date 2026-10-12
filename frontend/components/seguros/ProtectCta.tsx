export function ProtectCta() {
  return (
    <section className="bg-lime">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-5 py-8 sm:px-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-navy">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.2 12 4l8 7.2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.2V20h10v-9.8" />
            </svg>
          </span>
          <div>
            <h2 className="text-2xl font-extrabold text-navy">¿Querés proteger tu propiedad?</h2>
            <p className="mt-1 text-sm text-navy/80 sm:text-base">
              También te asesoramos en seguros para tu hogar, comercio o propiedad de alquiler.
            </p>
          </div>
        </div>
        <a
          href="#asesoramiento"
          className="inline-flex h-12 w-fit items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-[#0c1c34] lg:ml-auto"
        >
          Hablá con un asesor →
        </a>
      </div>
    </section>
  );
}
