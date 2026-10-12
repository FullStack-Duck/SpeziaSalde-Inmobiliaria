import type { Metadata } from "next";
import { LoginForm } from "@/components/login/LoginForm";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Iniciar sesión | Spezia Salde",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f6f8fb] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-md px-5 sm:px-6">
          <LoginForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
