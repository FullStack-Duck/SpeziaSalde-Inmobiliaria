import Image from "next/image";

const pillars = [
  {
    title: "Cerca de vos",
    description: "Un trato humano y directo, siempre disponibles para asesorarte.",
    image: "/images/nosotros/llaves.jpg",
    alt: "Llaves de una propiedad",
  },
  {
    title: "Soluciones reales",
    description: "Opciones concretas y adaptadas a tus necesidades.",
    image: "/images/nosotros/maqueta.jpg",
    alt: "Casa contemporánea",
  },
  {
    title: "Confianza",
    description: "Trabajamos con seriedad, transparencia y compromiso en cada gestión.",
    image: "/images/nosotros/handshake.jpg",
    alt: "Apretón de manos",
  },
];

export function ApproachSection() {
  return (
    <section id="enfoque" className="bg-[#f4f7fb] py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">NUESTRO ENFOQUE</p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase leading-[0.98] text-ink sm:text-4xl">
            Te acompañamos
            <br />
            <span className="text-lime">en cada etapa</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Escuchamos tus necesidades, entendemos tus objetivos y te brindamos soluciones a medida, ya sea que quieras comprar, vender, alquilar o asegurar lo que más te importa.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_rgba(16,36,64,0.06)]"
            >
              <div className="relative h-28 sm:h-32">
                <Image src={pillar.image} alt={pillar.alt} fill sizes="240px" className="object-cover" />
              </div>
              <div className="px-4 py-4">
                <h3 className="text-sm font-bold text-ink">{pillar.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
