import type { Metadata } from "next";
import Link from "next/link";
import { InquiryList } from "@/components/admin/InquiryList";
import { InsuranceCaseList } from "@/components/admin/InsuranceCaseList";
import { PropertyAdminList } from "@/components/admin/PropertyAdminList";
import { SessionNotice } from "@/components/admin/SessionNotice";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { fetchProperties } from "@/lib/properties-api";
import type { Property } from "@/data/properties";

export const metadata: Metadata = {
  title: "Propiedades | Admin | Spezia Salde",
};

export default async function AdminPage() {
  let properties: Property[] = [];
  let loadError = false;
  try {
    properties = await fetchProperties();
  } catch {
    loadError = true;
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f6f8fb] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[760px] px-5 sm:px-6">
          <SessionNotice />
          <div className="rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(16,36,64,0.06)] sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">ADMIN</p>
            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-2xl font-extrabold text-ink">Propiedades</h1>
              <Link
                href="/admin/propiedades/nueva"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-lime px-5 text-sm font-bold text-navy hover:bg-[#c5d420]"
              >
                Nueva propiedad
              </Link>
            </div>
            {loadError ? (
              <p className="mt-6 text-sm text-slate-600">
                No pudimos cargar las propiedades. Revisá que el backend esté corriendo en el puerto 8080.
              </p>
            ) : (
              <PropertyAdminList properties={properties} />
            )}
          </div>
          <InsuranceCaseList />
          <InquiryList />
        </div>
      </main>
      <Footer />
    </>
  );
}
