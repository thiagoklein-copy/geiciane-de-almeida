export const WHATSAPP_PHONE = "5551991931030";
export const WHATSAPP_DISPLAY = "(51) 99193-1030";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, Geiciane! Vi seu site e gostaria de agendar uma consulta.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_WHATSAPP_MESSAGES = {
  individual:
    "Olá, Geiciane! Gostaria de agendar Psicoterapia Individual (Adultos).",
  infantil:
    "Olá, Geiciane! Gostaria de agendar Psicoterapia Infantil e Adolescente.",
  online:
    "Olá, Geiciane! Gostaria de agendar Atendimento Online.",
  primeira:
    "Olá, Geiciane! Gostaria de agendar a Primeira Consulta / Acolhimento Inicial.",
} as const;
