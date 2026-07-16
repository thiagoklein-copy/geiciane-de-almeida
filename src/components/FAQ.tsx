"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const FAQ_ITEMS = [
  {
    question: "Como funciona a primeira sessão?",
    answer:
      "A primeira sessão é um momento de acolhimento. Conversamos sobre o que te trouxe até aqui, alinhamos expectativas e avaliamos juntos a frequência e a modalidade (presencial em Novo Hamburgo ou online) que fazem mais sentido para o seu momento.",
  },
  {
    question: "O atendimento é sigiloso?",
    answer:
      "Sim. O sigilo profissional é um princípio ético da psicologia e está presente em todo o processo terapêutico. Tudo o que é compartilhado nas sessões permanece em confidencialidade, conforme o Código de Ética Profissional do Psicólogo.",
  },
  {
    question: "Vocês atendem crianças?",
    answer:
      "Sim. Atendo crianças, adolescentes, adultos e idosos. No trabalho com crianças e adolescentes, a escuta é adaptada à faixa etária — com espaço para o lúdico e, quando necessário, diálogo cuidadoso com os responsáveis.",
  },
  {
    question: "Como funciona o atendimento online?",
    answer:
      "O atendimento online ocorre por videochamada, com a mesma qualidade de cuidado do presencial. Basta um ambiente reservado, conexão estável e um dispositivo com câmera. É uma opção prática para quem está em outra cidade ou prefere a comodidade de casa.",
  },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Perguntas frequentes"
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 divide-y divide-charcoal/10 rounded-3xl bg-white border border-charcoal/5 shadow-soft overflow-hidden">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.question} delay={0.05 * index}>
                <div>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-4 px-6 sm:px-8 py-5 text-left hover:bg-cream-soft/50 transition-colors"
                    >
                      <span className="font-display text-lg sm:text-xl font-semibold text-charcoal">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-soft text-terracotta transition-transform ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden
                      >
                        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 sm:px-8 pb-6 text-charcoal-muted leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
