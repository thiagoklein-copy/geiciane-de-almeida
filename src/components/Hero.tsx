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
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-28"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* Left — copy */}
          <Reveal className="rounded-3xl bg-cream-soft border border-charcoal/5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center shadow-soft">
            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-charcoal leading-[1.12] text-balance"
            >
              Um espaço de escuta para você se reencontrar
            </h1>

            <p className="mt-5 text-base sm:text-lg text-charcoal-muted leading-relaxed max-w-xl">
              Psicoterapia para crianças, adolescentes, adultos e idosos, com
              acolhimento, sigilo e cuidado em cada sessão — presencial em Novo
              Hamburgo ou online, onde você estiver.
            </p>

            <div className="mt-8">
              <motion.a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-terracotta px-6 py-3.5 text-base font-semibold text-white shadow-soft hover:bg-terracotta-dark transition-colors"
              >
                Agendar pelo WhatsApp
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-terracotta">
                  <ArrowIcon />
                </span>
              </motion.a>
            </div>
          </Reveal>

          {/* Right — photo + floating pills */}
          {/* TROCAR: substitua /images/hero-placeholder.jpg pela foto real de Geiciane ou do consultório IntegralSER */}
          <Reveal delay={0.12} direction="left" className="relative">
            <div className="relative h-[420px] sm:h-[520px] lg:h-full min-h-[480px] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="/images/hero-placeholder.svg"
                alt="Ambiente acolhedor de atendimento psicológico — imagem placeholder para foto profissional"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-charcoal/10"
                aria-hidden
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="absolute bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-8 flex flex-col gap-3 sm:items-end"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full bg-charcoal/55 backdrop-blur-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white shadow-float self-start sm:self-end">
                  <span
                    className="h-2 w-2 rounded-full bg-sage-soft shrink-0"
                    aria-hidden
                  />
                  Atendimento Presencial e Online
                </div>
                <div className="inline-flex items-center gap-2.5 rounded-full bg-charcoal/55 backdrop-blur-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white shadow-float self-start sm:self-end">
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 fill-terracotta-light shrink-0"
                    aria-hidden
                  >
                    <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z" />
                  </svg>
                  {SITE.rating} no Google
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
