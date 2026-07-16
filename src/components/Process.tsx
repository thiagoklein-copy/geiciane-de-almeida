"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Primeiro Contato",
    description:
      "Você me chama no WhatsApp e conta um pouco do que te trouxe até aqui.",
  },
  {
    number: "02",
    title: "Sessão de Acolhimento",
    description:
      "Nos conhecemos, alinhamos expectativas e definimos a frequência dos atendimentos.",
  },
  {
    number: "03",
    title: "Acompanhamento Contínuo",
    description:
      "Seguimos juntos, em sessões semanais, presenciais ou online, no seu ritmo.",
  },
] as const;

export default function Process() {
  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-24 lg:py-32"
      aria-labelledby="processo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="processo-heading"
            eyebrow="Como funciona"
            title="Três passos para começar o seu processo"
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="relative mt-16 max-w-3xl mx-auto">
          <div
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-terracotta/25 sm:-translate-x-px"
            aria-hidden
          />

          <ol className="space-y-12 sm:space-y-16">
            {STEPS.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li key={step.number} className="relative">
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
                      <article className="rounded-3xl bg-white border border-charcoal/5 p-6 shadow-soft">
                        <p className="text-sm font-semibold tracking-widest text-terracotta">
                          Passo {step.number}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-charcoal-muted leading-relaxed">
                          {step.description}
                        </p>
                      </article>
                    </Reveal>

                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-6 sm:top-1/2 sm:-translate-y-1/2 z-10">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-white font-display font-semibold shadow-soft ring-4 ring-cream">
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
