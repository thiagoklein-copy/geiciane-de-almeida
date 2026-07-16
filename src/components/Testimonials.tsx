"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const TESTIMONIALS = [
  {
    name: "Mariana B.",
    quote:
      "Fiz terapia com a psicóloga Geiciane por um pequeno período e dentro deste tempo me ajudou muito! Graças a ela hoje sou um pouco melhor… me fez ver pontos de vista diferentes, criar coragem para tomar decisões difíceis e ajudar a conhecer e…",
    initial: "M",
  },
  {
    name: "Rafaele Pozzebon",
    quote:
      "Uma excelente profissional! Maravilhosa! Uma honra ter a Geici como ouvinte kkkk",
    initial: "R",
  },
  {
    name: "Aline Marques",
    quote:
      "Ela tem contribuído muito para o meu crescimento. Profissional excelente, amo o seu trabalho ❤️",
    initial: "A",
  },
  {
    name: "Caroline Carla Terebinto",
    quote:
      "Ótima profissional! Tem empatia, uma boa ouvinte! Super recomendo",
    initial: "C",
  },
  {
    name: "Leticia Leal",
    quote: "Excelente profissional, muito atenciosa com as crianças.",
    initial: "L",
  },
  {
    name: "Cristiani de Lima",
    quote:
      "A Psico Geice é super acolhedora e oferece atendimentos online!",
    initial: "C",
  },
  {
    name: "Lee Dias",
    quote: "Uma ótima profissional!",
    initial: "L",
  },
  {
    name: "Maria Lucia de Souza Andrade",
    quote: "Ótimo!",
    initial: "M",
  },
] as const;

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-24 lg:py-32 bg-cream-soft/60"
      aria-labelledby="depoimentos-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="depoimentos-heading"
            eyebrow="Depoimentos"
            title="Histórias de quem encontrou um espaço de escuta"
            description="Avaliações reais de pacientes no Google."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={0.06 * i}>
              <figure className="h-full flex flex-col rounded-3xl bg-white border border-charcoal/5 p-7 shadow-soft hover:shadow-card transition-shadow">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage-muted font-display text-lg font-semibold"
                    aria-hidden
                  >
                    {item.initial}
                  </div>
                  <figcaption>
                    <p className="font-semibold text-charcoal">{item.name}</p>
                    <p className="text-sm text-charcoal-soft">
                      Avaliação no Google
                    </p>
                  </figcaption>
                </div>
                <blockquote className="mt-5 flex-1 text-charcoal-muted leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <div
                  className="mt-5 flex gap-0.5 text-terracotta"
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
