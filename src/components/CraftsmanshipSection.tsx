import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CRAFT_IMAGE,
  CRAFTSMANSHIP_PILLARS,
  FRAGRANCES,
  INTEREST_FORM_URL,
} from '../data/fragrances';
import { ResilientImage } from './ResilientImage';

export function CraftsmanshipSection() {
  const [selectedId, setSelectedId] = useState<string>(FRAGRANCES[0].id);
  const activeFragrance =
    FRAGRANCES.find((item) => item.id === selectedId) ?? FRAGRANCES[0];

  return (
    <section className="py-16 md:py-24 bg-[#F8F7F4]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div
          id="atelier"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
        >
          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] lg:min-h-[520px] rounded-xl overflow-hidden bg-[#EFECE6] border border-[#171614]/10">
              <ResilientImage
                src={CRAFT_IMAGE.src}
                alt={CRAFT_IMAGE.alt}
                fallbackTitle="Atelier Maison Nomade"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#6B655D] mb-2">
                O Atelier e o Processo
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#171614] tracking-tight text-balance">
                Matéria-prima rara, tempo sem pressa.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B453E]">
                Cada criação da Maison Nomade evita atalhos industriais. Trabalhamos com lotes reduzidos para garantir pureza botânica, profundidade resinosa e conforto prolongado na pele.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#171614]/12 border-y border-[#171614]/12">
              {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 flex gap-5 items-start">
                  <span className="font-display text-2xl font-medium text-[#967032] tabular-nums shrink-0 leading-tight">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#171614]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B453E]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          id="piramide"
          className="mt-20 pt-16 border-t border-[#171614]/12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#6B655D] mb-2">
                Arquitetura Olfativa
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#171614] tracking-tight text-balance">
                Explore a evolução de cada fragrância
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Selecionar perfume para inspecionar notas olfativas"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-lg self-start md:self-auto"
            >
              {FRAGRANCES.map((fragrance) => {
                const isSelected = fragrance.id === activeFragrance.id;
                return (
                  <button
                    key={fragrance.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(fragrance.id)}
                    className={`min-h-[40px] px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] ${
                      isSelected
                        ? 'bg-[#171614] text-[#F8F7F4]'
                        : 'text-[#524D46] hover:text-[#171614]'
                    }`}
                  >
                    {fragrance.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#EFECE6]/70 border border-[#171614]/10 p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#171614]/10">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#171614]">
                  {activeFragrance.name}
                </h3>
                <p className="mt-1 text-sm text-[#524D46]">
                  {activeFragrance.family} · {activeFragrance.concentration} ·{' '}
                  {activeFragrance.fixationHours}
                </p>
              </div>

              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-4 h-4 text-[#D6B57B]" strokeWidth={1.75} />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-xs font-medium text-[#6B655D]">
                  01. Notas de Saída · Primeiros 20 minutos
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeFragrance.pyramid.top.map((note) => (
                    <li
                      key={note}
                      className="text-base font-medium text-[#171614] pb-2 border-b border-[#171614]/10"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6B655D]">
                  02. Notas de Coração · De 1 a 5 horas
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeFragrance.pyramid.heart.map((note) => (
                    <li
                      key={note}
                      className="text-base font-medium text-[#171614] pb-2 border-b border-[#171614]/10"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6B655D]">
                  03. Notas de Fundo · Rastro até 16 horas
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeFragrance.pyramid.base.map((note) => (
                    <li
                      key={note}
                      className="text-base font-medium text-[#171614] pb-2 border-b border-[#171614]/10"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
