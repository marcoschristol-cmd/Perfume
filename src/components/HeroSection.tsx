import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, INTEREST_FORM_URL } from '../data/fragrances';
import { ResilientImage } from './ResilientImage';

const HERO_METRICS = [
  { value: '28%', label: 'Concentração Extrait de Parfum' },
  { value: '90 dias', label: 'Maceração lenta em lote fechado' },
  { value: '12h+', label: 'Fixação média comprovada na pele' },
  { value: '100 ml', label: 'Frascos de cristal numerados à mão' },
];

export function HeroSection() {
  return (
    <section className="pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 md:py-4">
            <div>
              <p className="text-sm font-medium text-[#6B655D] mb-5">
                Alta Perfumaria Autoral · Lote 04 Aberto para Reserva
              </p>

              <h1
                className="font-display font-medium text-[#171614] leading-[1.05] tracking-[-0.02em] text-balance max-w-xl"
                style={{ fontSize: 'clamp(2.5rem, 4.3vw, 4rem)' }}
              >
                A assinatura invisível que permanece na memória.
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.65] text-[#4B453E] max-w-[56ch]">
                Fragrâncias autorais formuladas em pequenos lotes com óleos botânicos raros de Grasse e da Sicília. Alta concentração Extrait para evoluir na pele por mais de doze horas com elegância silenciosa.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#171614]/10 flex flex-wrap items-center gap-5">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-sm md:text-base font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] active:translate-y-[1px] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-4 h-4 text-[#D6B57B]" strokeWidth={1.75} />
              </a>

              <a
                href="#colecao"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#171614] hover:text-[#967032] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-md"
              >
                <span>Explorar fragrâncias</span>
                <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[520px] rounded-xl overflow-hidden bg-[#EFECE6] border border-[#171614]/10">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="L'Ambre Nomade"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171614]/70 via-[#171614]/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-baseline justify-between gap-4 text-[#F8F7F4]">
                <span className="font-display text-xl font-medium tracking-tight">
                  L&apos;Ambre Nomade
                </span>
                <span className="text-xs font-medium text-[#F8F7F4]/90 tabular-nums whitespace-nowrap">
                  Extrait 30% · 100 ml
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-14 border-y border-[#171614]/12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#171614]/12">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 px-4 md:px-6 first:pl-0 last:pr-0">
              <div className="font-display text-3xl md:text-4xl font-medium text-[#171614] tabular-nums leading-none">
                {metric.value}
              </div>
              <p className="mt-2 text-sm text-[#524D46] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
