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
      "Sessão semanal com base em TCC e Terapia do Esquema, focada nas suas demandas e objetivos terapêuticos.",
    price: "a partir de R$150/sessão",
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
    title: "Atendimento a Crianças e Adolescentes",
    description:
      "Acompanhamento clínico adaptado à fase de desenvolvimento, com escuta sensível e técnicas apropriadas para cada idade.",
    price: "a partir de R$150/sessão",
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
    id: "avaliacao",
    title: "Avaliação Psicológica",
    description:
      "Processo estruturado de avaliação e devolutiva, com instrumentos validados e relatório clínico.",
    price: "consulte disponibilidade",
    message: SERVICE_WHATSAPP_MESSAGES.avaliacao,
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <path
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "primeira",
    title: "Primeira Consulta / Acolhimento Inicial",
    description:
      "Conversa inicial para entender sua demanda, alinhar expectativas e definir os próximos passos.",
    price: "consulte disponibilidade",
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

export default function Approach() {
  return (
    <section
      id="abordagem"
      className="py-20 sm:py-24 lg:py-28 bg-stone-soft/50"
      aria-labelledby="abordagem-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="abordagem-heading"
            eyebrow="Abordagem"
            title="Cuidado clínico com base científica"
            description="Terapia Cognitivo-Comportamental e Terapia do Esquema aplicadas ao seu momento e às suas necessidades."
          />
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-5 lg:gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={0.08 * i}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="h-full flex flex-col rounded-xl bg-white border border-slate/8 p-6 sm:p-7 shadow-soft hover:shadow-card"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate/8 text-slate">
                  {service.icon}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-slate leading-snug tracking-[-0.02em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-muted leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="mt-5 pt-5 border-t border-slate/8">
                  <p className="text-base font-semibold text-bronze">
                    {service.price}
                  </p>
                  <a
                    href={whatsappUrl(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate hover:text-bronze transition-colors"
                  >
                    Agendar
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center text-sm sm:text-base text-slate-muted max-w-2xl mx-auto leading-relaxed px-4 py-4 rounded-xl bg-bronze/8 border border-bronze/15">
            Espaço terapêutico seguro e respeitoso para a comunidade LGBTQIA+.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
