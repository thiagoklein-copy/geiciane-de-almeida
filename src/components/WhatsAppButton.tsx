"use client";

import { whatsappUrl } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir conversa no WhatsApp com Anderson Henrique"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-float animate-pulse-soft hover:scale-105 transition-transform"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8"
        fill="currentColor"
        aria-hidden
      >
        <path d="M16.04 4C9.45 4 4.1 9.34 4.1 15.92c0 2.1.55 4.15 1.6 5.96L4 28l6.3-1.65a11.9 11.9 0 005.74 1.47h.01c6.58 0 11.93-5.35 11.93-11.93C27.98 9.34 22.63 4 16.04 4zm6.97 16.88c-.29.82-1.7 1.5-2.38 1.6-.61.09-1.39.13-2.24-.14-.52-.16-1.18-.38-2.03-.74-3.57-1.54-5.9-5.15-6.08-5.39-.18-.24-1.47-1.95-1.47-3.72s.93-2.64 1.26-3c.33-.36.72-.45.96-.45h.69c.22 0 .52-.08.81.62.29.71.99 2.44 1.08 2.61.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.38.47-.54.63-.18.18-.36.37-.15.72.21.36.93 1.53 2 2.48 1.38 1.22 2.54 1.6 2.9 1.78.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1.99 2.46 1.17.36.18.6.27.69.42.09.15.09.87-.2 1.69z" />
      </svg>
    </a>
  );
}
