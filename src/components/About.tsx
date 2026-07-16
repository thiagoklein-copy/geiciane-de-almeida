"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-24 lg:py-32"
      aria-labelledby="sobre-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* TROCAR: foto profissional de Geiciane Almeida */}
          <Reveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="/images/about-placeholder.svg"
                alt="Retrato profissional da psicóloga Geiciane Almeida — imagem placeholder"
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
                title="Uma escuta sensível, acolhedora e humanizada"
              />
              <p className="mt-6 text-base sm:text-lg text-charcoal-muted leading-relaxed">
                Psicóloga formada pela Universidade Feevale, com experiência no
                Hospital de Sapiranga e atendimento clínico a pacientes de todas
                as idades. Meu trabalho é guiado pela psicanálise e por um olhar
                atento às particularidades de cada história, porque cada pessoa
                que chega até mim merece ser ouvida sem pressa e sem julgamento.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
