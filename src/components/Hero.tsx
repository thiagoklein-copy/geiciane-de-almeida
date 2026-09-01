"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          <Reveal className="flex flex-col justify-center py-4 lg:py-8">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">
              Psicólogo Clínico · {SITE.crp}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate leading-[1.08] text-balance tracking-[-0.03em]"
            >
              Falar, sentir, se relacionar — com mais clareza
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-muted leading-relaxed max-w-xl">
              Atendimento psicológico para crianças, adolescentes e adultos, com
              base científica em Terapia Cognitivo-Comportamental e Terapia do
              Esquema. Um espaço seguro para trabalhar comunicação, vínculos e
              limites.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <motion.a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-bronze px-6 py-3.5 text-base font-semibold text-white shadow-soft hover:bg-bronze-dark transition-colors"
              >
                Agendar pelo WhatsApp
                <ArrowIcon />
              </motion.a>
              <a
                href="#abordagem"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate/20 bg-transparent px-6 py-3.5 text-base font-semibold text-slate hover:bg-slate/5 transition-colors"
              >
                Conhecer a abordagem
              </a>
            </div>
          </Reveal>

          {/* TROCAR: substitua /images/hero-placeholder.svg pela foto real de Anderson ou do consultório */}
          <Reveal delay={0.12} direction="left" className="relative">
            <div className="relative h-[400px] sm:h-[480px] lg:h-full min-h-[460px] overflow-hidden rounded-xl shadow-card">
              <Image
                src="/images/hero-placeholder.svg"
                alt="Ambiente de atendimento psicológico — imagem placeholder para foto profissional"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-deep/50 via-transparent to-slate/10"
                aria-hidden
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="absolute bottom-5 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-6 flex flex-col gap-2.5 sm:items-end"
              >
                <div className="inline-flex items-center gap-2 rounded-lg bg-slate-deep/75 border border-white/10 px-3.5 py-2 text-sm font-medium text-white shadow-float self-start sm:self-end">
                  TCC · Terapia do Esquema
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-slate-deep/75 border border-white/10 px-3.5 py-2 text-sm font-medium text-white shadow-float self-start sm:self-end">
                  <StarIcon />
                  {SITE.rating} · {SITE.reviewsCount} avaliações no Google
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-10 lg:mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-8 border-t border-slate/10">
            <div className="flex -space-x-2.5" aria-hidden>
              {["A", "R", "J", "C", "M"].map((initial, i) => (
                <div
                  key={initial}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-stone bg-slate text-xs font-semibold text-white"
                  style={{ zIndex: 5 - i }}
                >
                  {initial}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-muted">
              <span className="font-semibold text-slate">
                {SITE.reviewsCount} avaliações
              </span>{" "}
              · nota {SITE.rating} no Google
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 fill-bronze-light shrink-0" aria-hidden>
      <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z" />
    </svg>
  );
}
