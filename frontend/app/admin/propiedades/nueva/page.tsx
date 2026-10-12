import type { Metadata } from "next";
import { emptyPropertyDraft, PropertyForm } from "@/components/admin/PropertyForm";
import { SessionNotice } from "@/components/admin/SessionNotice";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Nueva propiedad | Spezia Salde",
};

export default function NewPropertyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f6f8fb] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[760px] px-5 sm:px-6">
          <SessionNotice />
          <PropertyForm mode="create" initial={emptyPropertyDraft} />
        </div>
      </main>
      <Footer />
    </>
  );
}
