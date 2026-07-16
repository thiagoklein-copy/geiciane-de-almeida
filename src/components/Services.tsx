"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import {
  SERVICE_WHATSAPP_MESSAGES,
  whatsappUrl,
} from "@/lib/whatsapp";

const SERVICES = [
  {
    id: "individual",
    title: "Psicoterapia Individual (Adultos)",
    description:
      "Sessão semanal de 50 minutos, com escuta psicanalítica e cuidado contínuo ao seu processo.",
    price: "a partir de R$150/sessão",
    priceNote: "valor de referência — ajustar",
    message: SERVICE_WHATSAPP_MESSAGES.individual,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "infantil",
    title: "Psicoterapia Infantil e Adolescente",
    description:
      "Acompanhamento com escuta lúdica e sensível às necessidades de cada fase do desenvolvimento.",
    price: "a partir de R$150/sessão",
    priceNote: "valor de referência — ajustar",
    message: SERVICE_WHATSAPP_MESSAGES.infantil,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M12 3v3M8 8a4 4 0 108 0M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "online",
    title: "Atendimento Online",
    description:
      "Mesma qualidade de cuidado, com a praticidade de estar onde você estiver — em qualquer lugar do Brasil.",
    price: "a partir de R$140/sessão",
    priceNote: "valor de referência — ajustar",
    message: SERVICE_WHATSAPP_MESSAGES.online,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <rect
          x="3"
          y="5"
          width="18"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M8 21h8M12 17v4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "primeira",
    title: "Primeira Consulta / Acolhimento Inicial",
    description:
      "Conversa inicial para entender sua demanda, alinhar expectativas e sentir se o vínculo faz sentido.",
    price: "consulte disponibilidade",
    priceNote: "valor de referência — ajustar",
    message: SERVICE_WHATSAPP_MESSAGES.primeira,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M8 10h8M8 14h5M7 4h10a2 2 0 012 2v14l-4-2-4 2-4-2-4 2V6a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

export default function Services() {
  return (
    <section
      id="servicos"
      className="py-20 sm:py-24 lg:py-32 bg-cream-soft/60"
      aria-labelledby="servicos-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="servicos-heading"
            eyebrow="Serviços"
            title="Cuidado clínico para cada momento da vida"
            description="Atendimento presencial em Novo Hamburgo e online, com abordagem psicanalítica e acolhimento em cada sessão."
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={0.08 * i}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="h-full flex flex-col rounded-3xl bg-white border border-charcoal/5 p-6 sm:p-7 shadow-soft hover:shadow-card"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/15 text-sage-muted">
                  {service.icon}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-charcoal leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="mt-5 pt-5 border-t border-charcoal/8">
                  <p className="text-base font-semibold text-terracotta">
                    {service.price}
                  </p>
                  <p className="text-xs text-charcoal-soft mt-1 italic">
                    {service.priceNote}
                  </p>
                  <a
                    href={whatsappUrl(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-terracotta transition-colors"
                  >
                    Agendar
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
