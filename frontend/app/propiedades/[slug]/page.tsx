import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PropertyGallery } from "@/components/propiedades/PropertyGallery";
import { canonicalPropertySlug, fetchProperty, type PropertyDetail } from "@/lib/properties-api";
import { whatsappHref } from "@/data/site";

function countLabel(amount: number, singular: string, plural: string) {
  return `${amount} ${amount === 1 ? singular : plural}`;
}

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug: requested } = await params;
  const slug = canonicalPropertySlug(requested);
  try {
    const property = await fetchProperty(slug);
    if (!property) {
      return { title: "Propiedad no encontrada | Spezia Salde" };
    }
    return {
      title: `${property.title} | Spezia Salde`,
      description: property.description,
    };
  } catch {
    return { title: "Propiedad | Spezia Salde" };
  }
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug: requested } = await params;
  const slug = canonicalPropertySlug(requested);
  if (slug !== requested) {
    permanentRedirect(`/propiedades/${slug}`);
  }

  let property: PropertyDetail | null = null;
  let loadError = false;

  try {
    property = await fetchProperty(slug);
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-6">
          <p className="text-sm text-slate-600">
            No pudimos cargar esta propiedad. Revisá que el backend esté corriendo en el puerto 8080.
          </p>
          <Link href="/propiedades" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
            Volver al listado
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  if (!property) {
    notFound();
  }

  const isSale = property.operation === "venta";
  const consultHref = `${whatsappHref}?text=${encodeURIComponent(`Hola, quiero consultar por ${property.title}, ${property.address}.`)}`;

  return (
    <>
      <Header />
      <main className="bg-[#f5f7f8]">
        <div className="mx-auto w-full max-w-[1180px] px-5 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Miga de pan" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-navy">
              Inicio
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <Link href="/propiedades" className="hover:text-navy">
              Propiedades
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <span className="font-medium text-ink">{property.title}</span>
          </nav>

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <PropertyGallery images={property.images} alt={property.imageAlt} />

            <section className="rounded-2xl bg-white p-6 shadow-[0_10px_28px_rgba(16,36,64,0.06)]">
              <span
                className={`inline-flex rounded px-2 py-1 text-[11px] font-bold uppercase tracking-wide ${
                  isSale ? "bg-navy text-white" : "bg-lime text-navy"
                }`}
              >
                {isSale ? "Venta" : "Alquiler"}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-ink">{property.title}</h1>
              <p className="mt-3 text-3xl font-extrabold text-ink">{property.price}</p>
              <p className="mt-2 text-sm text-slate-600">
                {property.type} · {property.neighborhood}
              </p>
              <ul className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                <li>{countLabel(property.bedrooms, "dormitorio", "dormitorios")}</li>
                <li>{countLabel(property.bathrooms, "baño", "baños")}</li>
                <li>{property.area}</li>
              </ul>
              <p className="mt-4 text-sm text-slate-600">{property.address}</p>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{property.description}</p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={consultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
                >
                  Consultar por WhatsApp
                </a>
                <Link
                  href="/contacto"
                  className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-lg border border-[#d5dbe3] bg-white px-5 text-sm font-bold text-ink hover:bg-[#f7f9fb]"
                >
                  Enviar un mensaje
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
