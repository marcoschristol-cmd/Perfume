import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  FRAGRANCES,
  INTEREST_FORM_URL,
  type Fragrance,
  type OlfactoryFamily,
} from '../data/fragrances';
import { ResilientImage } from './ResilientImage';

const FAMILIES: OlfactoryFamily[] = ['Todos', 'Âmbar', 'Amadeirado', 'Floral'];

export function CollectionSection() {
  const [selectedFamily, setSelectedFamily] = useState<OlfactoryFamily>('Todos');
  const [inspectedFragrance, setInspectedFragrance] = useState<Fragrance | null>(null);

  useEffect(() => {
    if (!inspectedFragrance) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectedFragrance(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedFragrance]);

  const flagship = FRAGRANCES.find((item) => item.id === 'ambre-nomade')!;
  const collectionItems = FRAGRANCES.filter((item) => item.id !== 'ambre-nomade');

  const showFlagship =
    selectedFamily === 'Todos' || selectedFamily === flagship.family;

  const filteredGridItems =
    selectedFamily === 'Todos'
      ? collectionItems
      : collectionItems.filter((item) => item.family === selectedFamily);

  return (
    <section id="colecao" className="py-16 md:py-24 bg-[#EFECE6]/60 border-b border-[#171614]/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#6B655D] mb-2">
              Coleção Exclusiva
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#171614] tracking-tight text-balance">
              Quatro composições em pequena tiragem
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar fragrâncias por família olfativa"
            className="inline-flex items-center gap-1 p-1 bg-[#E5E0D6] rounded-lg self-start md:self-auto"
          >
            {FAMILIES.map((family) => {
              const isActive = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFamily(family)}
                  className={`min-h-[40px] px-4 py-2 text-xs md:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] ${
                    isActive
                      ? 'bg-[#F8F7F4] text-[#171614] shadow-xs'
                      : 'text-[#524D46] hover:text-[#171614]'
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>
        </div>

        {showFlagship && (
          <article className="mb-8 rounded-xl bg-[#F8F7F4] border border-[#171614]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 bg-[#EFECE6] aspect-[4/3] lg:aspect-auto">
              <ResilientImage
                src={flagship.image}
                alt={flagship.imageAlt}
                fallbackTitle={flagship.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B655D]">
                  <span>{flagship.family}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{flagship.concentration}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{flagship.volume}</span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl font-medium text-[#171614] tracking-tight">
                    {flagship.name}
                  </h3>
                  <span className="text-lg font-semibold text-[#171614] tabular-nums whitespace-nowrap">
                    {flagship.price}
                  </span>
                </div>

                <p className="mt-4 text-sm md:text-base leading-relaxed text-[#4B453E]">
                  {flagship.story}
                </p>

                <p className="mt-5 text-xs text-[#6B655D] leading-relaxed">
                  Notas centrais: {flagship.pyramid.top[0]} · {flagship.pyramid.heart[0]} ·{' '}
                  {flagship.pyramid.base[0]} · {flagship.pyramid.base[1]}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#171614]/10 flex flex-wrap items-center gap-4">
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
                >
                  <span>Tenho interesse</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D6B57B]" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={() => setInspectedFragrance(flagship)}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-medium text-[#171614] border border-[#171614]/20 rounded-md hover:border-[#171614]/50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
                >
                  Ver ficha olfativa
                </button>
              </div>
            </div>
          </article>
        )}

        {filteredGridItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGridItems.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl bg-[#F8F7F4] border border-[#171614]/10 overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#6B655D]">
                      <span>{item.family}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.concentration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.volume}</span>
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-medium text-[#171614] tracking-tight">
                        {item.name}
                      </h3>
                      <span className="text-[15px] font-semibold text-[#171614] tabular-nums whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B453E]">
                      {item.summary}
                    </p>

                    <p className="mt-4 text-xs text-[#6B655D]">
                      {item.editionNote} · {item.fixationHours}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#171614]/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setInspectedFragrance(item)}
                      className="min-h-[42px] px-3 py-2 text-xs md:text-sm font-medium text-[#4B453E] hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-md"
                    >
                      Ver notas
                    </button>

                    <a
                      href={INTEREST_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-5 py-2 text-xs md:text-sm font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
                    >
                      <span>Tenho interesse</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D6B57B]" strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {inspectedFragrance && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-fragrance-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171614]/60 backdrop-blur-xs"
          onClick={() => setInspectedFragrance(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#F8F7F4] rounded-xl border border-[#171614]/15 overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#171614]/10">
              <div className="text-xs font-medium text-[#6B655D]">
                <span>Ficha Olfativa</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{inspectedFragrance.family}</span>
              </div>
              <button
                type="button"
                aria-label="Fechar ficha olfativa"
                onClick={() => setInspectedFragrance(null)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md text-[#524D46] hover:text-[#171614] hover:bg-[#EFECE6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 md:p-8 max-h-[82vh] overflow-y-auto">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h3
                  id="modal-fragrance-title"
                  className="font-display text-3xl font-medium text-[#171614]"
                >
                  {inspectedFragrance.name}
                </h3>
                <span className="text-lg font-semibold text-[#171614] tabular-nums">
                  {inspectedFragrance.price} · {inspectedFragrance.volume}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4B453E]">
                {inspectedFragrance.story}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-[#171614]/10">
                <div>
                  <p className="text-xs font-medium text-[#6B655D] mb-2">Notas de Saída</p>
                  <ul className="space-y-1 text-sm text-[#171614]">
                    {inspectedFragrance.pyramid.top.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#6B655D] mb-2">Notas de Coração</p>
                  <ul className="space-y-1 text-sm text-[#171614]">
                    {inspectedFragrance.pyramid.heart.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#6B655D] mb-2">Notas de Fundo</p>
                  <ul className="space-y-1 text-sm text-[#171614]">
                    {inspectedFragrance.pyramid.base.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#524D46]">
                <span>Fixação: {inspectedFragrance.fixationHours}</span>
                <span>Projeção: {inspectedFragrance.sillage}</span>
                <span>Indicação: {inspectedFragrance.occasion}</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setInspectedFragrance(null)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#524D46] hover:text-[#171614] rounded-md transition-colors cursor-pointer"
                >
                  Fechar
                </button>
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032]"
                >
                  <span>Tenho interesse em {inspectedFragrance.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D6B57B]" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
