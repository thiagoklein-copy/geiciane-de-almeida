import { NAV_LINKS, SITE } from "@/lib/site";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-deep text-stone/80 pt-16 pb-10" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-bold text-stone tracking-[-0.02em]">
              Anderson Henrique
            </p>
            <p className="mt-1 text-sm text-stone/55">
              Psicólogo Clínico · {SITE.crp}
            </p>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Psicoterapia com base em TCC e Terapia do Esquema para crianças,
              adolescentes e adultos em Canoas, RS.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-stone mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-stone transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-sm hover:text-stone transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-stone mb-4">
              Contato
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-stone transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-stone transition-colors"
                >
                  {SITE.instagram}
                </a>
              </li>
              <li className="leading-relaxed max-w-xs">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-stone transition-colors"
                >
                  {SITE.addressShort}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-stone mb-4">
              Horário
            </p>
            <p className="text-sm leading-relaxed">{SITE.hours}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-stone/45">
          <p>© {year} {SITE.shortName}. Todos os direitos reservados.</p>
          <p>Feito com carinho</p>
        </div>
      </div>
    </footer>
  );
}
