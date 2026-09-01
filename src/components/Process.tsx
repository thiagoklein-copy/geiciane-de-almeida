"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const STEPS = [
  {
    title: "Primeiro Contato",
    description:
      "Você me chama no WhatsApp e conta um pouco do que te trouxe até aqui.",
  },
  {
    title: "Sessão de Acolhimento",
    description:
      "Conversamos para entender sua demanda e alinhar como o acompanhamento vai funcionar.",
  },
  {
    title: "Acompanhamento Contínuo",
    description:
      "Seguimos em sessões semanais, com base em TCC e Terapia do Esquema, no seu ritmo.",
  },
] as const;

export default function Process() {
  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="processo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="processo-heading"
            eyebrow="Como funciona"
            title="Três passos para começar"
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="relative mt-14 max-w-3xl mx-auto">
          <div
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-bronze/25 sm:-translate-x-px"
            aria-hidden
          />

          <ol className="space-y-10 sm:space-y-14">
            {STEPS.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li key={step.title} className="relative">
                  <div
                    className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 ${
                      isLeft ? "" : "sm:flex-row-reverse"
                    }`}
                  >
                    <Reveal
                      direction={isLeft ? "right" : "left"}
                      className={`sm:w-[calc(50%-2rem)] pl-16 sm:pl-0 ${
                        isLeft ? "sm:pr-10 sm:text-right" : "sm:pl-10"
                      }`}
                    >
                      <article className="rounded-xl bg-white border border-slate/8 p-6 shadow-soft">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate tracking-[-0.02em]">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-slate-muted leading-relaxed">
                          {step.description}
                        </p>
                      </article>
                    </Reveal>

                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-6 sm:top-1/2 sm:-translate-y-1/2 z-10">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-bronze text-white font-display font-bold text-lg shadow-soft ring-4 ring-stone">
                        {index + 1}
                      </span>
                    </div>

                    <div className="hidden sm:block sm:w-[calc(50%-2rem)]" aria-hidden />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
