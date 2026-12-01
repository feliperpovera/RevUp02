import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandCard, Eyebrow, GiantNumeral, Reveal, SectionHeading } from "@/components/brand/kit";
import { goToForm } from "@/config/links";
import { useLang } from "@/config/i18n";

// Import client logos
import mianLogo from "@/assets/clients/mian-logo.webp";
import newlifeLogo from "@/assets/clients/newlife-logo.webp";
import hostuLogo from "@/assets/clients/hostu-logo.webp";
import europeanLogo from "@/assets/clients/european-logo.webp";
import velezLogo from "@/assets/clients/velez-logo.webp";
import intrawestLogo from "@/assets/clients/intrawest-logo.webp";
import monasteryLogo from "@/assets/clients/monastery-logo.webp";
import distrihogarLogo from "@/assets/clients/distrihogar-logo.webp";
import veraLogo from "@/assets/clients/vera-logo.webp";
import hera23Logo from "@/assets/clients/hera23-logo.webp";
import invirtiendoLogo from "@/assets/clients/invirtiendo-logo.webp";
import xpressfoamLogo from "@/assets/clients/xpressfoam-logo.webp";
import maylinLogo from "@/assets/clients/maylin-logo.webp";

// url: client website; leave out until confirmed.
// ar: logo width/height (files are trimmed to their content), used to give every logo the same visual weight.
const CLIENTS: { company: string; logo: string; ar: number; url?: string }[] = [
  { company: "Vélez", logo: velezLogo, ar: 3.95, url: "https://www.velez.com.co" },
  { company: "Monastery Couture", logo: monasteryLogo, ar: 2.26, url: "https://www.monasterycouture.com" },
  { company: "Distrihogar", logo: distrihogarLogo, ar: 3.29, url: "https://distrihogar.com" },
  { company: "MIAN", logo: mianLogo, ar: 1.58, url: "https://mianhousedecor.com/" },
  { company: "New Life Furniture", logo: newlifeLogo, ar: 2.53, url: "https://newlifefurniture.com" },
  { company: "IntraWest Management", logo: intrawestLogo, ar: 0.56 },
  { company: "Host U", logo: hostuLogo, ar: 2.18 },
  { company: "European Luxury Wall Finishes", logo: europeanLogo, ar: 1.07, url: "https://europeanluxurywallfinishes.com" },
  { company: "Vera Seguros", logo: veraLogo, ar: 1.54, url: "https://veraseguros.com" },
  { company: "Hera 23", logo: hera23Logo, ar: 1.29, url: "https://hera23.com" },
  { company: "Invirtiendo", logo: invirtiendoLogo, ar: 5.24, url: "https://invirtiendoo.vercel.app/" },
  { company: "Xpress Foam", logo: xpressfoamLogo, ar: 1.65, url: "https://xpressfoam.com" },
  { company: "Maylin Mattress", logo: maylinLogo, ar: 1.48, url: "https://maylinmattress.com/" },
];

const CORNERS = ["tl", "tr", "bl", "br"] as const;

const COPY = {
  en: {
    eyebrow: "Our Clients",
    titleA: "Brands that",
    titleB: "grow with us.",
    lede: "Small and large businesses in the USA and Latin America trust us with their growth.",
    visit: (company: string) => `Visit ${company} website`,
    logoAlt: (company: string) => `${company} logo`,
    ctaTitle: "Your business could be next.",
    ctaText: "Small shop or big brand — let's have a quick, no-pressure chat about your goals.",
    book: "Book a Meeting",
  },
  es: {
    eyebrow: "Nuestros clientes",
    titleA: "Marcas que",
    titleB: "crecen con nosotros.",
    lede: "Negocios pequeños y grandes en EE. UU. y Latinoamérica nos confían su crecimiento.",
    visit: (company: string) => `Visita el sitio web de ${company}`,
    logoAlt: (company: string) => `Logo de ${company}`,
    ctaTitle: "Tu negocio podría ser el próximo.",
    ctaText: "Negocio pequeño o gran marca: tengamos una charla rápida y sin presión sobre tus metas.",
    book: "Agenda una reunión",
  },
};

// Same ink area for every logo, capped so tall marks don't tower and wide wordmarks fit the card.
const LOGO_AREA = 5200;
const logoWidth = (ar: number) => Math.round(Math.min(Math.sqrt(LOGO_AREA * ar), 72 * ar, 165));

/** Plain block until the client's website is confirmed (no <a> without href). */
const ClientLink = ({ url, label, children }: { url?: string; label: string; children: ReactNode }) =>
  url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {children}
    </a>
  ) : (
    <div className="h-full rounded-3xl">{children}</div>
  );

export const Testimonials = () => {
  const t = COPY[useLang()];
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-graphite py-24 md:py-32"
      aria-labelledby="testimonials-heading"
    >
      {/* Giant tinted chapter numeral, behind content */}
      <GiantNumeral value="003" className="-top-10 right-[-2%] text-cream/[0.04]" />

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Eyebrow index="003" label={t.eyebrow} tone="light" className="mb-10" />
          </Reveal>

          <Reveal delay={0.1} className="mb-14 max-w-3xl md:mb-20">
            <SectionHeading
              tone="light"
              title={
                <span id="testimonials-heading">
                  {t.titleA} <span className="text-accent">{t.titleB}</span>
                </span>
              }
              lede={t.lede}
            />
          </Reveal>

          {/* Client logos — same card treatment as Official Partners */}
          <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
            {CLIENTS.map((client, index) => (
              <Reveal
                as="li"
                key={client.company}
                delay={(index % 5) * 0.08}
                className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
              >
                <ClientLink url={client.url} label={t.visit(client.company)}>
                <BrandCard
                  corner={CORNERS[index % CORNERS.length]}
                  className="group flex h-full min-h-[180px] flex-col items-center justify-center gap-5 p-6 md:min-h-[200px] md:p-8"
                >
                  <img
                    src={client.logo}
                    alt={t.logoAlt(client.company)}
                    loading="lazy"
                    style={{ width: logoWidth(client.ar) }}
                    className="h-auto max-w-full object-contain opacity-80 grayscale mix-blend-multiply transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 dark:invert dark:mix-blend-screen dark:group-hover:grayscale"
                  />
                  <span className="text-center font-heading text-base text-foreground/70 transition-colors duration-300 group-hover:text-performance md:text-lg">
                    {client.company}
                  </span>
                </BrandCard>
                </ClientLink>
              </Reveal>
            ))}
          </ul>

          {/* Friendly CTA */}
          <Reveal className="mt-10">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-8 md:flex-row md:items-center md:p-10">
              <div>
                <p className="font-heading text-3xl leading-tight text-graphite md:text-4xl">{t.ctaTitle}</p>
                <p className="mt-2 text-base text-graphite/70">
                  {t.ctaText}
                </p>
              </div>
              <Button
                size="lg"
                onClick={goToForm}
                className="group h-14 shrink-0 rounded-full bg-graphite px-8 text-base font-semibold text-cream hover:bg-graphite/90"
              >
                {t.book}
                <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
