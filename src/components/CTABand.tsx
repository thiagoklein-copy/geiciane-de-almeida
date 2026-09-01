"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { whatsappUrl } from "@/lib/whatsapp";

export default function CTABand() {
  return (
    <section
      className="py-16 sm:py-20"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl bg-slate-deep px-8 py-14 sm:px-12 sm:py-16 lg:px-16 text-center shadow-float">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 15% 20%, rgba(184,135,79,0.35), transparent 50%), radial-gradient(circle at 85% 80%, rgba(255,255,255,0.06), transparent 45%)",
              }}
              aria-hidden
            />

            <div className="relative max-w-2xl mx-auto">
              <h2
                id="cta-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-stone leading-tight text-balance tracking-[-0.03em]"
              >
                Dar o primeiro passo pode começar com uma mensagem
              </h2>
              <p className="mt-5 text-base sm:text-lg text-stone/75 leading-relaxed">
                Fale comigo agora pelo WhatsApp e vamos entender juntos como
                posso te ajudar.
              </p>
              <motion.a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-bronze px-8 py-3.5 text-base font-semibold text-white hover:bg-bronze-dark transition-colors shadow-soft"
              >
                Chamar no WhatsApp
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
