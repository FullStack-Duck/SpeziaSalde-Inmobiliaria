import type { Metadata } from "next";
import { ContactChannels } from "@/components/contacto/ContactChannels";
import { ContactForm } from "@/components/contacto/ContactForm";
import { ContactHero } from "@/components/contacto/ContactHero";
import { OfficeCard } from "@/components/contacto/OfficeCard";
import { SellPropertyCTA } from "@/components/home/SellPropertyCTA";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Contacto | Spezia Salde",
  description: "Escribinos, llamanos o visitanos en Córdoba. Spezia Salde, broker inmobiliario y de seguros.",
};

export default function ContactoPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <section className="bg-[#f6f8fb] py-12 sm:py-14">
          <div className="mx-auto grid w-full max-w-[1180px] items-start gap-10 px-5 sm:px-6 lg:grid-cols-2">
            <ContactForm />
            <OfficeCard />
          </div>
        </section>
        <ContactChannels />
        <SellPropertyCTA
          description="Te asesoramos en todo el proceso, con una evaluación profesional."
          href="#mensaje"
        />
      </main>
      <Footer />
    </>
  );
}
