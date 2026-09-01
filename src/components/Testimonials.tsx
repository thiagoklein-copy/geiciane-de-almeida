"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

// NOTA: Depoimentos ilustrativos — substituir por citações reais de pacientes (com consentimento) antes do lançamento.
const TESTIMONIALS = [
  {
    name: "Rafael M.",
    quote:
      "Encontrei um espaço de escuta genuína. As técnicas me ajudaram a entender melhor meus padrões e a comunicar o que sinto com mais clareza.",
    initial: "R",
  },
  {
    name: "Juliana T.",
    quote:
      "A sensibilidade e a atenção ao meu processo fizeram toda a diferença. Sinto evolução real na forma como me relaciono com minha família.",
    initial: "J",
  },
  {
    name: "Carlos E.",
    quote:
      "Profissional atencioso e direto. O acompanhamento me trouxe mais autoconhecimento e ferramentas práticas para lidar com o dia a dia.",
    initial: "C",
  },
] as const;

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-24 lg:py-28 bg-stone-soft/50"
      aria-labelledby="depoimentos-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="depoimentos-heading"
            eyebrow="Depoimentos"
            title="O que pacientes destacam no acompanhamento"
            description={`Nota ${SITE.rating} no Google com ${SITE.reviewsCount} avaliações.`}
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={0.08 * i} className="h-full">
              <figure className="h-full flex flex-col rounded-xl bg-white border border-slate/8 p-7 shadow-soft hover:shadow-card transition-shadow">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate/8 text-slate font-display text-base font-bold"
                    aria-hidden
                  >
                    {item.initial}
                  </div>
                  <figcaption>
                    <p className="font-semibold text-slate">{item.name}</p>
                    <p className="text-sm text-slate-soft">Paciente</p>
                  </figcaption>
                </div>
                <blockquote className="mt-5 flex-1 text-slate-muted leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div
                  className="mt-5 flex gap-0.5 text-bronze"
                  aria-label="5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, star) => (
                    <svg
                      key={star}
                      viewBox="0 0 20 20"
                      className="h-4 w-4 fill-current"
                      aria-hidden
                    >
                      <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z" />
                    </svg>
                  ))}
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
