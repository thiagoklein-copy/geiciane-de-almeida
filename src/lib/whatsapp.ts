export const WHATSAPP_PHONE = "5551992811269";
export const WHATSAPP_DISPLAY = "(51) 99281-1269";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Anderson! Vi seu site e gostaria de agendar uma consulta.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_WHATSAPP_MESSAGES = {
  individual:
    "Olá, Anderson! Gostaria de agendar Psicoterapia Individual (Adultos).",
  infantil:
    "Olá, Anderson! Gostaria de agendar Atendimento a Crianças e Adolescentes.",
  avaliacao:
    "Olá, Anderson! Gostaria de saber mais sobre Avaliação Psicológica.",
  primeira:
    "Olá, Anderson! Gostaria de agendar a Primeira Consulta / Acolhimento Inicial.",
} as const;
