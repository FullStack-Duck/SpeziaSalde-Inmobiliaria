import type { Metadata } from "next";
import { AdvisorySection } from "@/components/seguros/AdvisorySection";
import { CoverageSection } from "@/components/seguros/CoverageSection";
import { FaqSection } from "@/components/seguros/FaqSection";
import { InsuranceHero } from "@/components/seguros/InsuranceHero";
import { ProtectCta } from "@/components/seguros/ProtectCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Seguros | Spezia Salde",
  description: "Coberturas de automotor, hogar, comercio y vida en Córdoba.",
};

export default function SegurosPage() {
  return (
    <>
      <Header />
      <main>
        <InsuranceHero />
        <CoverageSection />
        <AdvisorySection />
        <FaqSection />
        <ProtectCta />
      </main>
      <Footer />
    </>
  );
}
