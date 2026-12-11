import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL, TESTIMONIALS } from '../data/fragrances';

export function TestimonialsAndCtaSection() {
  return (
    <>
      <section
        id="depoimentos"
        className="py-16 md:py-24 bg-[#EFECE6]/50 border-t border-[#171614]/10"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#6B655D] mb-2">
              Experiências Reais
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#171614] tracking-tight text-balance">
              Quem experimentou o lote anterior
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-xl bg-[#F8F7F4] border border-[#171614]/10 p-7 flex flex-col justify-between"
              >
                <p className="text-sm md:text-[15px] leading-relaxed text-[#36322D]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                <footer className="mt-6 pt-5 border-t border-[#171614]/10">
                  <div className="text-sm font-semibold text-[#171614]">
                    {testimonial.name}
                  </div>
                  <div className="mt-1 text-xs text-[#6B655D]">
                    {testimonial.role} · {testimonial.fragrance}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-[#171614] text-[#F8F7F4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#D6B57B] mb-3">
                Lista de Interesse · Lote 04
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-medium tracking-[0.01em] text-[#F8F7F4] leading-[1.1] text-balance">
                Reserve seu frasco ou solicite o kit de descoberta.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#D8D3CA] max-w-[58ch]">
                Como produzimos em tiragens pequenas, os pedidos do lote atual são confirmados por ordem de inscrição. Clique no botão ao lado, informe sua fragrância preferida no formulário rápido e nossa equipe retorna com a disponibilidade e opções de envio.
              </p>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="rounded-xl bg-[#22201D] border border-[#F8F7F4]/12 p-7 md:p-8 w-full lg:max-w-md">
                <p className="text-sm font-medium text-[#F8F7F4]">
                  Atendimento direto do atelier
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C7C1B7]">
                  Leva menos de 1 minuto para preencher o formulário de interesse e garantir prioridade no lote 04.
                </p>

                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-base font-medium bg-[#D6B57B] text-[#171614] rounded-md hover:bg-[#E1C491] active:translate-y-[1px] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F7F4]"
                >
                  <span>Tenho interesse</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </a>

                <p className="mt-4 text-xs text-[#9E988E]">
                  Envio segurado para todo o Brasil · Acompanha amostra de cortesia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
