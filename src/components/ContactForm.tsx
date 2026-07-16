"use client";

import { FormEvent, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/site";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

const MOTIVOS = [
  "Ansiedade",
  "Autoconhecimento",
  "Terapia Infantil",
  "Outro",
] as const;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [motivo, setMotivo] = useState<string>(MOTIVOS[0]);
  const [mensagem, setMensagem] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const composedMessage = [
    `Olá, Geiciane! Meu nome é ${nome || "[nome]"}.`,
    `Telefone: ${telefone || "[telefone]"}.`,
    `Motivo: ${motivo}.`,
    mensagem ? `Mensagem: ${mensagem}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="contato"
      className="py-20 sm:py-24 lg:py-32 bg-cream-soft/60"
      aria-labelledby="contato-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <Reveal>
            <SectionHeading
              id="contato-heading"
              eyebrow="Contato"
              title="Vamos conversar sobre o que você precisa"
              description="Preencha o formulário ou fale diretamente pelo WhatsApp. Respondo com acolhimento e no seu tempo."
            />

            <ul className="mt-10 space-y-5 text-charcoal-muted">
              <li className="flex gap-3">
                <span className="mt-1 text-terracotta" aria-hidden>
                  <PinIcon />
                </span>
                <div>
                  <p className="font-semibold text-charcoal">Endereço</p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-terracotta transition-colors leading-relaxed"
                  >
                    {SITE.address}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-terracotta" aria-hidden>
                  <PhoneIcon />
                </span>
                <div>
                  <p className="font-semibold text-charcoal">WhatsApp</p>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-terracotta transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-terracotta" aria-hidden>
                  <InstagramIcon />
                </span>
                <div>
                  <p className="font-semibold text-charcoal">Instagram</p>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-terracotta transition-colors"
                  >
                    {SITE.instagram}
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-charcoal/5 p-6 sm:p-8 shadow-card space-y-5"
              noValidate={false}
            >
              <div>
                <label
                  htmlFor="nome"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Nome
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  autoComplete="name"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full rounded-2xl border border-charcoal/15 bg-cream/50 px-4 py-3 text-charcoal outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label
                  htmlFor="telefone"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Telefone / WhatsApp
                </label>
                <input
                  id="telefone"
                  name="telefone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className="w-full rounded-2xl border border-charcoal/15 bg-cream/50 px-4 py-3 text-charcoal outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                  placeholder="(51) 99999-9999"
                />
              </div>

              <div>
                <label
                  htmlFor="motivo"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  O que te motiva a buscar terapia?
                </label>
                <select
                  id="motivo"
                  name="motivo"
                  required
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full rounded-2xl border border-charcoal/15 bg-cream/50 px-4 py-3 text-charcoal outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition"
                >
                  {MOTIVOS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mensagem"
                  className="block text-sm font-semibold text-charcoal mb-2"
                >
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  className="w-full rounded-2xl border border-charcoal/15 bg-cream/50 px-4 py-3 text-charcoal outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 transition resize-y min-h-[120px]"
                  placeholder="Conte um pouco do que você gostaria de trabalhar..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-terracotta px-6 py-3.5 text-base font-semibold text-white hover:bg-terracotta-dark transition-colors shadow-soft"
              >
                Enviar mensagem
              </button>

              {submitted ? (
                <div
                  role="status"
                  className="rounded-2xl bg-sage/15 border border-sage/30 px-4 py-4 text-sm text-charcoal-muted"
                >
                  <p className="font-semibold text-charcoal">
                    Obrigada pelo interesse!
                  </p>
                  <p className="mt-1">
                    Em um site em produção, este formulário enviaria sua
                    mensagem por e-mail ou CRM. Por enquanto, você pode
                    continuar pelo WhatsApp.
                  </p>
                  <a
                    href={whatsappUrl(composedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex font-semibold text-terracotta hover:text-terracotta-dark"
                  >
                    ou prefere falar direto?
                  </a>
                </div>
              ) : (
                <p className="text-center text-sm text-charcoal-soft">
                  ou{" "}
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-terracotta hover:text-terracotta-dark"
                  >
                    prefere falar direto?
                  </a>
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path
        d="M12 21s7-5.3 7-11a7 7 0 10-14 0c0 5.7 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3A2 2 0 0119 19.5 15.5 15.5 0 014.5 5a2 2 0 012-1.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}
