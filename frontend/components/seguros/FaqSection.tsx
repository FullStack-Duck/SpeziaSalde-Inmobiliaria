"use client";

import { useState } from "react";
import { insuranceFaqs } from "@/data/seguros";

export function FaqSection() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="preguntas" className="bg-white py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-500">PREGUNTAS FRECUENTES</p>
            <h2 className="mt-2 text-3xl font-extrabold uppercase leading-[0.95] text-ink sm:text-4xl">
              Todo lo que necesitás saber
            </h2>
          </div>
          <a href="#preguntas" className="hidden text-sm font-semibold text-accent sm:inline">
            Ver todas las preguntas →
          </a>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {insuranceFaqs.map((item) => {
            const expanded = open === item.question;
            return (
              <div key={item.question} className="rounded-xl border border-[#e6ebf2] bg-white">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : item.question)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-ink"
                >
                  {item.question}
                  <span className="text-lg leading-none text-slate-400" aria-hidden="true">
                    {expanded ? "–" : "+"}
                  </span>
                </button>
                {expanded ? <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
