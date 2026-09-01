"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

const STATS = [
  {
    value: `${SITE.rating} ★`,
    label: "Avaliação no Google",
  },
  {
    value: String(SITE.reviewsCount),
    label: "Avaliações de pacientes",
  },
  {
    value: "TCC + Esquema",
    label: "Abordagem baseada em evidências",
  },
] as const;

export default function About() {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="sobre-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* TROCAR: foto profissional de Anderson Henrique */}
          <Reveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-card">
              <Image
                src="/images/about-placeholder.svg"
                alt="Retrato profissional do psicólogo Anderson Henrique — imagem placeholder"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                id="sobre-heading"
                eyebrow="Sobre"
                title="Uma psicologia ética, científica e acolhedora"
              />
              <p className="mt-6 text-base sm:text-lg text-slate-muted leading-relaxed">
                Psicólogo clínico ({SITE.crp}) com formação em Terapia
                Cognitivo-Comportamental e Terapia do Esquema, além de
                pós-graduação em Terapias Comportamentais Contextuais e em
                Neuropsicologia. Atendo crianças, adolescentes e adultos,
                sempre respeitando a singularidade e a história de cada pessoa.
                Também sou um espaço seguro para a população LGBTQIA+ — um
                cuidado livre de julgamentos, pautado em ciência e em escuta
                real.
              </p>
            </Reveal>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={0.08 * i}>
                  <div className="rounded-xl border border-slate/10 bg-white p-5 shadow-soft">
                    <p className="font-display text-xl sm:text-2xl font-bold text-slate tracking-[-0.02em]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-muted leading-snug">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
