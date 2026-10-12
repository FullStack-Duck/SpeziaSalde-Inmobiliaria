import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutHero } from "@/components/nosotros/AboutHero";
import { AboutStory } from "@/components/nosotros/AboutStory";
import { ApproachSection } from "@/components/nosotros/ApproachSection";
import { ConsultCta } from "@/components/nosotros/ConsultCta";

export const metadata: Metadata = {
  title: "Nosotros | Spezia Salde",
  description: "Conocé al equipo de Spezia Salde, broker inmobiliario y de seguros en Córdoba.",
};

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <ApproachSection />
        <ConsultCta />
      </main>
      <Footer />
    </>
  );
}
